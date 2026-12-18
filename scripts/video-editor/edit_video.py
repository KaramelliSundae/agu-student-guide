#!/usr/bin/env python3
"""
Auto-edit video with smart jump cuts, Instagram Reels-style dynamic word-by-word captions,
and remapped transcripts (SRT, VTT, JSON, TXT).
"""

import argparse
import concurrent.futures
import json
import math
import shutil
import subprocess
import time
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageFont


# ── Time formatting helpers ──────────────────────────────────────────────────

def fmt_srt(sec: float) -> str:
    sec = max(0.0, sec)
    ms = int(round((sec - int(sec)) * 1000))
    total = int(sec)
    if ms == 1000:
        total += 1
        ms = 0
    h, rem = divmod(total, 3600)
    m, s = divmod(rem, 60)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def fmt_vtt(sec: float) -> str:
    return fmt_srt(sec).replace(",", ".")


def fmt_mmss(sec: float) -> str:
    total = int(max(0.0, sec))
    m, s = divmod(total, 60)
    return f"{m:02d}:{s:02d}"


# ── Timeline remapping ───────────────────────────────────────────────────────

def extract_all_words(transcript_raw: dict) -> list[dict]:
    words = []
    for seg in transcript_raw.get("segments", []):
        for w in seg.get("words", []):
            text = w.get("word", "").strip()
            if not text:
                continue
            # Merge detached Turkish apostrophe suffixes (e.g. "Erasmus" + "'a" -> "Erasmus'a")
            if words and (text.startswith("'") or text.startswith("’") or text in {".", ",", "!", "?", ":", ";"}):
                words[-1]["word"] += text
                words[-1]["end"] = max(words[-1]["end"], float(w["end"]))
                continue
            words.append({
                "word": text,
                "start": float(w["start"]),
                "end": float(w["end"]),
            })
    return words


def remap_time(t: float, segments_map: list[dict]) -> float | None:
    """Map an original timestamp into the new edited timeline (snapping to next segment if in a cut)."""
    for seg in segments_map:
        if seg["orig_start"] <= t <= seg["orig_end"]:
            offset = max(0.0, min(t - seg["orig_start"], seg["duration"]))
            return round(seg["new_start"] + offset, 3)
        if t < seg["orig_start"]:
            return round(seg["new_start"], 3)
    return None


def remap_words(words: list[dict], segments_map: list[dict]) -> list[dict]:
    """Remap Whisper word timestamps into the edited timeline."""
    remapped = []
    for w in words:
        mid = 0.5 * (w["start"] + w["end"])
        for seg in segments_map:
            if seg["orig_start"] <= mid <= seg["orig_end"]:
                ns = seg["new_start"] + max(0.0, w["start"] - seg["orig_start"])
                ne = seg["new_start"] + min(seg["duration"], max(w["end"] - seg["orig_start"], w["start"] - seg["orig_start"] + 0.06))
                if ne <= ns:
                    ne = ns + 0.06
                remapped.append({
                    "word": w["word"],
                    "start": round(ns, 3),
                    "end": round(ne, 3),
                    "seg_idx": seg["index"],
                })
                break
    # Ensure monotonically non-overlapping word timings
    for i in range(len(remapped) - 1):
        if remapped[i]["end"] > remapped[i + 1]["start"]:
            remapped[i]["end"] = remapped[i + 1]["start"]
            if remapped[i]["end"] <= remapped[i]["start"]:
                remapped[i]["end"] = round(remapped[i]["start"] + 0.04, 3)
    return remapped


# ── Caption grouping (Instagram Reels style) ─────────────────────────────────

def group_words_into_captions(
    words: list[dict],
    max_words: int = 4,
    max_chars: int = 26,
    max_gap: float = 0.45,
) -> list[dict]:
    """Group words into punchy 2-4 word Reels caption blocks."""
    groups = []
    cur: list[dict] = []

    def flush():
        nonlocal cur
        if not cur:
            return
        groups.append({
            "start": cur[0]["start"],
            "end": cur[-1]["end"],
            "text": " ".join(w["word"] for w in cur),
            "words": cur,
        })
        cur = []

    for w in words:
        if cur:
            prev = cur[-1]
            gap = w["start"] - prev["end"]
            cur_len = sum(len(x["word"]) for x in cur) + len(cur) + len(w["word"])
            ends_sentence = prev["word"].endswith((".", "!", "?"))
            ends_clause = prev["word"].endswith((",", ";", ":")) and len(cur) >= 2
            changed_seg = prev["seg_idx"] != w["seg_idx"] and gap > 0.15
            if (
                len(cur) >= max_words
                or cur_len > max_chars
                or gap > max_gap
                or ends_sentence
                or ends_clause
                or changed_seg
            ):
                flush()
        cur.append(w)
    flush()
    return groups


# ── Pillow RGBA Reels caption renderer ───────────────────────────────────────

def find_font(size: int) -> ImageFont.FreeTypeFont:
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/System/Library/Fonts/HelveticaNeue.ttc",
        "/System/Library/Fonts/Supplemental/Tahoma Bold.ttf",
    ]
    for path in candidates:
        if Path(path).exists():
            try:
                return ImageFont.truetype(path, size=size)
            except Exception:
                continue
    return ImageFont.load_default()


def render_caption_png(
    words: list[dict],
    active_idx: int,
    out_path: Path,
    canvas_w: int = 1080,
    canvas_h: int = 340,
    font_size: int = 62,
):
    """Render an Instagram Reels-style caption PNG with highlighted active word."""
    img = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    font = find_font(font_size)

    # Split into 1 or 2 balanced lines if wide
    max_line_w = canvas_w - 120
    word_texts = [w["word"] for w in words]

    def measure_line(idxs: list[int]) -> float:
        text = " ".join(word_texts[i] for i in idxs)
        bbox = draw.textbbox((0, 0), text, font=font, stroke_width=5)
        return bbox[2] - bbox[0]

    all_idxs = list(range(len(words)))
    if measure_line(all_idxs) <= max_line_w or len(words) <= 2:
        lines = [all_idxs]
    else:
        mid = math.ceil(len(words) / 2)
        lines = [all_idxs[:mid], all_idxs[mid:]]

    # Compute metrics
    space_w = draw.textbbox((0, 0), " ", font=font)[2] + 6
    line_h = int(font_size * 1.38)
    total_h = line_h * len(lines)
    start_y = (canvas_h - total_h) // 2

    # First pass: compute exact bounding box of all text for a subtle dark backdrop pill
    line_layouts = []
    min_x, min_y, max_x, max_y = canvas_w, canvas_h, 0, 0
    for li, idxs in enumerate(lines):
        widths = []
        for idx in idxs:
            bb = draw.textbbox((0, 0), word_texts[idx], font=font, stroke_width=5)
            widths.append(bb[2] - bb[0])
        line_w = sum(widths) + space_w * max(0, len(idxs) - 1)
        x = (canvas_w - line_w) / 2
        y = start_y + li * line_h
        items = []
        for idx, ww in zip(idxs, widths):
            items.append((idx, x, y, ww))
            min_x = min(min_x, x)
            min_y = min(min_y, y)
            max_x = max(max_x, x + ww)
            max_y = max(max_y, y + font_size)
            x += ww + space_w
        line_layouts.append(items)

    # Soft translucent dark rounded container behind caption for legibility on any background
    pad_x, pad_y = 30, 18
    draw.rounded_rectangle(
        [min_x - pad_x, min_y - pad_y, max_x + pad_x, max_y + pad_y + 8],
        radius=26,
        fill=(10, 15, 28, 165),
    )

    # Second pass: draw active word highlight pill + words
    for items in line_layouts:
        for idx, x, y, ww in items:
            txt = word_texts[idx]
            if idx == active_idx:
                # Active word pill (vibrant yellow-gold with dark navy bold text)
                px, py = 14, 8
                draw.rounded_rectangle(
                    [x - px, y - py, x + ww + px, y + font_size + py + 4],
                    radius=16,
                    fill=(255, 212, 59, 255),
                )
                draw.text(
                    (x, y),
                    txt,
                    font=font,
                    fill=(15, 30, 54, 255),
                )
            else:
                # Inactive word: crisp white with dark outline + subtle drop shadow
                draw.text(
                    (x + 2, y + 3),
                    txt,
                    font=font,
                    fill=(0, 0, 0, 180),
                )
                draw.text(
                    (x, y),
                    txt,
                    font=font,
                    fill=(255, 255, 255, 255),
                    stroke_width=4,
                    stroke_fill=(0, 0, 0, 230),
                )

    img.save(out_path, "PNG", compress_level=1)


def render_speaker_badge(
    name: str,
    role: str,
    out_path: Path,
) -> Path:
    """Render a sleek AGÜ-styled glassmorphic speaker name badge PNG."""
    name_font = find_font(42)
    role_font = find_font(26)

    tmp = Image.new("RGBA", (10, 10), (0, 0, 0, 0))
    td = ImageDraw.Draw(tmp)
    nb = td.textbbox((0, 0), name, font=name_font)
    rb = td.textbbox((0, 0), role, font=role_font)
    text_w = max(nb[2] - nb[0], rb[2] - rb[0])

    pad_left = 36
    pad_right = 34
    pad_y = 22
    w = int(text_w + pad_left + pad_right)
    h = int((nb[3] - nb[1]) + (rb[3] - rb[1]) + pad_y * 2 + 18)

    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Dark navy glass background pill
    draw.rounded_rectangle(
        [0, 0, w - 1, h - 1],
        radius=20,
        fill=(15, 30, 54, 210),
        outline=(255, 255, 255, 45),
        width=2,
    )
    # AGÜ crimson accent bar on left
    draw.rounded_rectangle(
        [12, 16, 22, h - 16],
        radius=5,
        fill=(158, 18, 26, 255),
    )
    # Name + Role
    draw.text((pad_left, pad_y - 2), name, font=name_font, fill=(255, 255, 255, 255))
    draw.text((pad_left, pad_y + (nb[3] - nb[1]) + 14), role, font=role_font, fill=(226, 232, 240, 235))

    img.save(out_path, "PNG", compress_level=1)
    return out_path


def build_caption_concat(
    groups: list[dict],
    total_duration: float,
    frames_dir: Path,
    canvas_w: int = 1080,
    canvas_h: int = 340,
) -> Path:
    """Render all caption state PNGs and build an ffconcat timeline file."""
    if frames_dir.exists():
        shutil.rmtree(frames_dir)
    frames_dir.mkdir(parents=True, exist_ok=True)

    blank_path = frames_dir / "blank.png"
    Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0)).save(blank_path, "PNG", compress_level=1)

    events: list[tuple[float, float, Path]] = []
    frame_counter = 0

    for g in groups:
        g_words = g["words"]
        for wi, w in enumerate(g_words):
            start = w["start"]
            # Hold active highlight until next word in group starts (or word end + small tail)
            if wi < len(g_words) - 1:
                end = max(w["end"], g_words[wi + 1]["start"])
            else:
                end = w["end"] + 0.08
            if end <= start:
                end = start + 0.05
            png_path = frames_dir / f"cap_{frame_counter:05d}.png"
            render_caption_png(g_words, wi, png_path, canvas_w, canvas_h)
            events.append((start, end, png_path))
            frame_counter += 1

    # Ensure strictly non-overlapping events
    timeline: list[tuple[Path, float]] = []
    cursor = 0.0
    for start, end, png_path in events:
        if start > cursor + 0.015:
            timeline.append((blank_path, start - cursor))
            cursor = start
        elif start < cursor:
            start = cursor
        dur = end - start
        if dur < 0.02:
            continue
        timeline.append((png_path, dur))
        cursor = start + dur

    if cursor < total_duration:
        timeline.append((blank_path, max(0.05, total_duration - cursor)))

    concat_path = frames_dir / "captions.ffconcat"
    lines = ["ffconcat version 1.0"]
    for p, dur in timeline:
        lines.append(f"file '{p.resolve()}'")
        lines.append(f"duration {dur:.4f}")
    if timeline:
        # FFmpeg concat demuxer requires repeating the final file
        lines.append(f"file '{timeline[-1][0].resolve()}'")

    concat_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return concat_path


# ── FFmpeg segment extraction & final render ─────────────────────────────────

def extract_segment(
    idx: int,
    start: float,
    end: float,
    video_path: Path,
    seg_dir: Path,
    width: int = 1080,
    height: int = 1920,
) -> Path:
    dur = end - start
    out_path = seg_dir / f"seg_{idx:04d}.mkv"
    fade = min(0.015, dur / 4.0)
    afade_out_st = max(0.0, dur - fade)
    cmd = [
        "ffmpeg", "-y",
        "-ss", f"{start:.3f}",
        "-t", f"{dur:.3f}",
        "-i", str(video_path),
        "-vf", f"fps=30,scale={width}:{height}:force_original_aspect_ratio=decrease,pad={width}:{height}:(ow-iw)/2:(oh-ih)/2",
        "-af", f"highpass=f=80,afade=t=in:st=0:d={fade:.4f},afade=t=out:st={afade_out_st:.4f}:d={fade:.4f},aresample=48000",
        "-c:v", "libx264", "-preset", "ultrafast", "-crf", "16", "-pix_fmt", "yuv420p",
        "-c:a", "pcm_s16le",
        "-shortest",
        "-loglevel", "error",
        str(out_path),
    ]
    subprocess.run(cmd, check=True)
    return out_path


def probe_duration(path: Path) -> float:
    out = subprocess.check_output([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(path),
    ]).decode().strip()
    return float(out)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--video", type=Path, required=True)
    parser.add_argument("--transcript", type=Path, required=True)
    parser.add_argument("--plan", type=Path, required=True)
    parser.add_argument("--out-dir", type=Path, default=Path("videos/edited"))
    parser.add_argument("--work-dir", type=Path, default=Path("videos/work"))
    parser.add_argument("--caption-y", type=int, default=1380)
    parser.add_argument("--speaker-name", type=str, default="Melisa Tecik")
    parser.add_argument("--speaker-role", type=str, default="AGÜ MBG · Doktora Öğrencisi")
    parser.add_argument("--reuse-segments", action="store_true")
    args = parser.parse_args()

    t0 = time.time()
    args.out_dir.mkdir(parents=True, exist_ok=True)
    seg_dir = args.work_dir / "segments"
    plan = json.loads(args.plan.read_text(encoding="utf-8"))
    transcript_raw = json.loads(args.transcript.read_text(encoding="utf-8"))
    keep_list = plan["keep"]

    seg_paths: list[Path | None] = [seg_dir / f"seg_{i:04d}.mkv" for i in range(len(keep_list))]
    if args.reuse_segments and all(p is not None and p.exists() for p in seg_paths):
        print(f"[1/4] Reusing {len(keep_list)} already-extracted segments...", flush=True)
    else:
        if seg_dir.exists():
            shutil.rmtree(seg_dir)
        seg_dir.mkdir(parents=True, exist_ok=True)
        print(f"[1/4] Extracting {len(keep_list)} kept segments in parallel...", flush=True)
        seg_paths = [None] * len(keep_list)
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
            futs = {
                pool.submit(extract_segment, i, float(item["start"]), float(item["end"]), args.video, seg_dir): i
                for i, item in enumerate(keep_list)
            }
            for fut in concurrent.futures.as_completed(futs):
                i = futs[fut]
                seg_paths[i] = fut.result()

    # Probe exact actual durations of each extracted segment for drift-free timestamp remapping!
    segments_map = []
    cursor = 0.0
    seg_concat_lines = []
    for i, (item, sp) in enumerate(zip(keep_list, seg_paths)):
        assert sp is not None
        actual_dur = probe_duration(sp)
        segments_map.append({
            "index": i,
            "orig_start": float(item["start"]),
            "orig_end": float(item["end"]),
            "new_start": round(cursor, 3),
            "new_end": round(cursor + actual_dur, 3),
            "duration": round(actual_dur, 3),
            "note": item.get("note", ""),
        })
        cursor += actual_dur
        seg_concat_lines.append(f"file '{sp.resolve()}'")

    total_duration = round(cursor, 3)
    seg_list_path = seg_dir / "segments.txt"
    seg_list_path.write_text("\n".join(seg_concat_lines) + "\n", encoding="utf-8")
    print(f"      Edited duration: {total_duration:.1f}s ({fmt_mmss(total_duration)})", flush=True)

    print("[2/4] Remapping word timestamps & generating transcripts (SRT, VTT, JSON, TXT)...", flush=True)
    all_words = extract_all_words(transcript_raw)
    remapped_words = remap_words(all_words, segments_map)
    caption_groups = group_words_into_captions(remapped_words)

    # Remap chapters if provided in plan
    chapters = []
    for ch in plan.get("chapters", []):
        new_t = remap_time(float(ch["orig_time"]), segments_map)
        if new_t is not None:
            chapters.append({
                "time": fmt_mmss(new_t),
                "seconds": round(new_t, 2),
                "label": ch["label"],
            })

    # Export SRT & VTT
    srt_lines = []
    vtt_lines = ["WEBVTT", ""]
    for idx, g in enumerate(caption_groups, 1):
        srt_lines.append(f"{idx}\n{fmt_srt(g['start'])} --> {fmt_srt(g['end'])}\n{g['text']}\n")
        vtt_lines.append(f"{fmt_vtt(g['start'])} --> {fmt_vtt(g['end'])}\n{g['text']}\n")

    (args.out_dir / "transcript.srt").write_text("\n".join(srt_lines), encoding="utf-8")
    (args.out_dir / "transcript.vtt").write_text("\n".join(vtt_lines), encoding="utf-8")

    # Export readable TXT transcript with chapters + timestamps
    txt_lines = []
    if args.speaker_name:
        txt_lines.append(f"Konuşmacı: {args.speaker_name} ({args.speaker_role})")
        txt_lines.append("")
    if chapters:
        txt_lines.append("=== BÖLÜMLER / TIMESTAMPS ===")
        for ch in chapters:
            label = ch["label"]["tr"] if isinstance(ch["label"], dict) else ch["label"]
            txt_lines.append(f"{ch['time']} - {label}")
        txt_lines.append("")
    txt_lines.append("=== TRANSKRİPT ===")
    for g in caption_groups:
        txt_lines.append(f"[{fmt_mmss(g['start'])}] {g['text']}")
    (args.out_dir / "transcript.txt").write_text("\n".join(txt_lines) + "\n", encoding="utf-8")

    # Export structured JSON for website integration
    transcript_json = {
        "speaker": {
            "name": args.speaker_name,
            "role": args.speaker_role,
        },
        "duration": total_duration,
        "duration_formatted": fmt_mmss(total_duration),
        "language": transcript_raw.get("language", "tr"),
        "chapters": chapters,
        "segments": [
            {
                "start": g["start"],
                "end": g["end"],
                "timestamp": fmt_mmss(g["start"]),
                "text": g["text"],
                "words": [{"word": w["word"], "start": w["start"], "end": w["end"]} for w in g["words"]],
            }
            for g in caption_groups
        ],
    }
    (args.out_dir / "transcript.json").write_text(
        json.dumps(transcript_json, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    print(f"[3/4] Rendering Instagram Reels caption overlays ({len(caption_groups)} blocks)...", flush=True)
    cap_concat = build_caption_concat(caption_groups, total_duration, args.work_dir / "captions_png")
    badge_png = render_speaker_badge(args.speaker_name, args.speaker_role, args.work_dir / "speaker_badge.png")

    print("[4/4] Compositing final video with speaker badge, burned-in captions & normalized audio...", flush=True)
    final_mp4 = args.out_dir / "edited_reels.mp4"
    cmd = [
        "ffmpeg", "-y",
        "-f", "concat", "-safe", "0", "-i", str(seg_list_path),
        "-f", "concat", "-safe", "0", "-i", str(cap_concat),
        "-i", str(badge_png),
        "-filter_complex",
        f"[0:v][1:v]overlay=x=(W-w)/2:y={args.caption_y}:shortest=1[vcap];"
        f"[vcap][2:v]overlay=x=48:y=96[vout];"
        f"[0:a]loudnorm=I=-14:TP=-1.5:LRA=11[aout]",
        "-map", "[vout]", "-map", "[aout]",
        "-c:v", "libx264", "-preset", "fast", "-crf", "24", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-movflags", "+faststart",
        "-loglevel", "error",
        str(final_mp4),
    ]
    subprocess.run(cmd, check=True)

    dt = time.time() - t0
    size_mb = final_mp4.stat().st_size / (1024 * 1024)
    print(f"DONE in {dt:.1f}s -> {final_mp4} ({size_mb:.1f} MB, {fmt_mmss(total_duration)})", flush=True)


if __name__ == "__main__":
    main()
