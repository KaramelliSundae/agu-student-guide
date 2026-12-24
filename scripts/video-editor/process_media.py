#!/usr/bin/env python3
"""
Unified video & audio interview processor:
- Applies explicit cut ranges + word-safe silence trimming
- Cleans Turkish proper-noun Whisper typos & merges apostrophe suffixes
- Renders AGÜ speaker badge + Instagram Reels-style dynamic word-by-word captions
- Directly encodes web-ready 720p MP4 (portrait 720x1280 or landscape 1280x720) + poster + VTT + JSON
- Or for audio-only (.m4a): polishes voice with loudnorm + outputs compact web M4A + remapped transcript
"""

import argparse
import concurrent.futures
import json
import math
import re
import shutil
import subprocess
import time
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


WORD_FIXES = {
    "Güm": "Gül",
    "Akü": "AGÜ",
    "Agü": "AGÜ",
    "Agi": "AGÜ",
    "Agü'de": "AGÜ'de",
    "Agü'nün": "AGÜ'nün",
    "Agü'ye": "AGÜ'ye",
    "Agü'yü": "AGÜ'yü",
    "Akü'de": "AGÜ'de",
    "Akü'nün": "AGÜ'nün",
    "Akü'ye": "AGÜ'ye",
    "TÜSEP": "TÜSEB",
    "22.09": "2209",
    "lavlarını": "lablarını",
    "bilsever": "bilgisayar",
    "sevimize": "CV'mize",
    "uğramalı": "uygulamalı",
    "biyoinformatikin": "biyoinformatiğin",
    "deneler": "deneyler",
    "beceleri": "becerileri",
    "ortamayla": "ortalamayla",
    "stajyada": "staj ya da",
    "Mutlugun": "Mutlugün",
    "Mıklugün": "Mutlugün",
    "Akyuz": "Akyüz",
    "Akgür": "Akyüz",
    "Sari": "Sarı",
    "Tutkuz": "Topuz",
}


def fmt_vtt(sec: float) -> str:
    sec = max(0.0, sec)
    ms = int(round((sec - int(sec)) * 1000))
    total = int(sec)
    if ms == 1000:
        total += 1
        ms = 0
    h, rem = divmod(total, 3600)
    m, s = divmod(rem, 60)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"


def fmt_mmss(sec: float) -> str:
    total = int(max(0.0, sec))
    m, s = divmod(total, 60)
    return f"{m:02d}:{s:02d}"


def clean_word(text: str) -> str:
    stripped = text.strip()
    m = re.match(r"^([^\wğüşöçıİĞÜŞÖÇ]*)(.*?)([^\wğüşöçıİĞÜŞÖÇ]*)$", stripped)
    if not m:
        return stripped
    pre, core, post = m.groups()
    if core in WORD_FIXES:
        core = WORD_FIXES[core]
    return f"{pre}{core}{post}"


def probe_media(path: Path) -> dict:
    out = subprocess.check_output([
        "ffprobe", "-v", "error", "-print_format", "json",
        "-show_format", "-show_streams", str(path),
    ]).decode()
    data = json.loads(out)
    dur = float(data["format"]["duration"])
    vstream = next((s for s in data["streams"] if s.get("codec_type") == "video"), None)
    if not vstream:
        return {"duration": dur, "has_video": False, "is_vertical": False, "width": 0, "height": 0}
    w = int(vstream["width"])
    h = int(vstream["height"])
    rotation = 0
    for sd in vstream.get("side_data_list", []):
        if "rotation" in sd:
            rotation = abs(int(sd["rotation"]))
    if rotation in (90, 270):
        w, h = h, w
    return {"duration": dur, "has_video": True, "is_vertical": h > w, "width": w, "height": h}


def probe_duration(path: Path) -> float:
    out = subprocess.check_output([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(path),
    ]).decode().strip()
    return float(out)


def find_font(size: int) -> ImageFont.FreeTypeFont:
    for path in (
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/System/Library/Fonts/HelveticaNeue.ttc",
        "/System/Library/Fonts/Supplemental/Tahoma Bold.ttf",
    ):
        if Path(path).exists():
            try:
                return ImageFont.truetype(path, size=size)
            except Exception:
                continue
    return ImageFont.load_default()


def extract_clean_words(transcript_raw: dict, start_bound: float, end_bound: float, drop_ranges: list[tuple[float, float]]) -> list[dict]:
    words = []
    for seg in transcript_raw.get("segments", []):
        for w in seg.get("words", []):
            ws = float(w["start"])
            we = float(w["end"])
            if we < start_bound or ws > end_bound:
                continue
            mid = 0.5 * (ws + we)
            if any(ds <= mid <= de for ds, de in drop_ranges):
                continue
            text = clean_word(w.get("word", ""))
            if not text:
                continue
            # Filter classic Whisper hallucination at very end
            if text.lower() in ("altyazı", "m.k.") and ws > end_bound - 5:
                continue
            if words and (text.startswith("'") or text.startswith("’") or text in {".", ",", "!", "?", ":", ";"}):
                words[-1]["word"] += text
                words[-1]["end"] = max(words[-1]["end"], we)
                continue
            words.append({"word": text, "start": ws, "end": we})
    return words


def build_keep_intervals(
    start_bound: float,
    end_bound: float,
    silences: list[dict],
    words: list[dict],
    drop_ranges: list[tuple[float, float]],
    min_cut_silence: float = 0.45,
) -> list[dict]:
    cut_ranges: list[tuple[float, float]] = list(drop_ranges)
    word_spans = [(w["start"] - 0.06, w["end"] + 0.06) for w in words]

    for sil in silences:
        s_start = float(sil["start"])
        s_end = float(sil["end"])
        if s_end <= start_bound or s_start >= end_bound:
            continue
        free_pieces = [(s_start + 0.09, s_end - 0.09)]
        for w_s, w_e in word_spans:
            if w_e < s_start or w_s > s_end:
                continue
            next_pieces = []
            for ps, pe in free_pieces:
                if w_e <= ps or w_s >= pe:
                    next_pieces.append((ps, pe))
                else:
                    if w_s > ps:
                        next_pieces.append((ps, w_s))
                    if w_e < pe:
                        next_pieces.append((w_e, pe))
            free_pieces = next_pieces
        for ps, pe in free_pieces:
            if (pe - ps) >= min_cut_silence:
                cut_ranges.append((ps, pe))

    cut_ranges.sort()
    merged: list[list[float]] = []
    for cs, ce in cut_ranges:
        if not merged or cs > merged[-1][1]:
            merged.append([cs, ce])
        else:
            merged[-1][1] = max(merged[-1][1], ce)

    intervals: list[list[float]] = []
    cur = start_bound
    for cs, ce in merged:
        if ce <= cur:
            continue
        if cs >= end_bound:
            break
        if cs > cur:
            intervals.append([cur, min(cs, end_bound)])
        cur = max(cur, min(ce, end_bound))
    if cur < end_bound:
        intervals.append([cur, end_bound])

    return [{"start": round(s, 3), "end": round(e, 3)} for s, e in intervals if (e - s) >= 0.25]


def remap_time(t: float, segments_map: list[dict]) -> float | None:
    for seg in segments_map:
        if seg["orig_start"] <= t <= seg["orig_end"]:
            offset = max(0.0, min(t - seg["orig_start"], seg["duration"]))
            return round(seg["new_start"] + offset, 3)
        if t < seg["orig_start"]:
            return round(seg["new_start"], 3)
    return None


def remap_words(words: list[dict], segments_map: list[dict]) -> list[dict]:
    remapped = []
    for w in words:
        mid = 0.5 * (w["start"] + w["end"])
        for seg in segments_map:
            if seg["orig_start"] <= mid <= seg["orig_end"]:
                ns = seg["new_start"] + max(0.0, w["start"] - seg["orig_start"])
                ne = seg["new_start"] + min(
                    seg["duration"],
                    max(w["end"] - seg["orig_start"], w["start"] - seg["orig_start"] + 0.06),
                )
                if ne <= ns:
                    ne = ns + 0.06
                remapped.append({
                    "word": w["word"],
                    "start": round(ns, 3),
                    "end": round(ne, 3),
                    "seg_idx": seg["index"],
                })
                break
    for i in range(len(remapped) - 1):
        if remapped[i]["end"] > remapped[i + 1]["start"]:
            remapped[i]["end"] = remapped[i + 1]["start"]
            if remapped[i]["end"] <= remapped[i]["start"]:
                remapped[i]["end"] = round(remapped[i]["start"] + 0.04, 3)
    return remapped


def group_words_into_captions(words: list[dict], max_words: int = 4, max_chars: int = 28) -> list[dict]:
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
            if (
                len(cur) >= max_words
                or cur_len > max_chars
                or gap > 0.45
                or prev["word"].endswith((".", "!", "?"))
                or (prev["word"].endswith((",", ";", ":")) and len(cur) >= 2)
                or (prev["seg_idx"] != w["seg_idx"] and gap > 0.15)
            ):
                flush()
        cur.append(w)
    flush()
    return groups


def render_speaker_badge(name: str, role: str, out_path: Path, scale: float = 1.0) -> Path:
    name_font = find_font(int(30 * scale))
    role_font = find_font(int(18 * scale))
    tmp = Image.new("RGBA", (10, 10), (0, 0, 0, 0))
    td = ImageDraw.Draw(tmp)
    nb = td.textbbox((0, 0), name, font=name_font)
    rb = td.textbbox((0, 0), role, font=role_font)
    text_w = max(nb[2] - nb[0], rb[2] - rb[0])

    pad_left = int(26 * scale)
    pad_right = int(24 * scale)
    pad_y = int(15 * scale)
    w = int(text_w + pad_left + pad_right)
    h = int((nb[3] - nb[1]) + (rb[3] - rb[1]) + pad_y * 2 + int(12 * scale))

    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle(
        [0, 0, w - 1, h - 1],
        radius=int(14 * scale),
        fill=(15, 30, 54, 212),
        outline=(255, 255, 255, 45),
        width=2,
    )
    draw.rounded_rectangle(
        [int(8 * scale), int(11 * scale), int(15 * scale), h - int(11 * scale)],
        radius=4,
        fill=(158, 18, 26, 255),
    )
    draw.text((pad_left, pad_y - 2), name, font=name_font, fill=(255, 255, 255, 255))
    draw.text((pad_left, pad_y + (nb[3] - nb[1]) + int(9 * scale)), role, font=role_font, fill=(226, 232, 240, 235))
    img.save(out_path, "PNG", compress_level=1)
    return out_path


def render_caption_png(
    words: list[dict],
    active_idx: int,
    out_path: Path,
    canvas_w: int,
    canvas_h: int,
    font_size: int,
):
    img = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    font = find_font(font_size)

    max_line_w = canvas_w - 84
    word_texts = [w["word"] for w in words]

    def measure_line(idxs: list[int]) -> float:
        text = " ".join(word_texts[i] for i in idxs)
        bbox = draw.textbbox((0, 0), text, font=font, stroke_width=3)
        return bbox[2] - bbox[0]

    all_idxs = list(range(len(words)))
    if measure_line(all_idxs) <= max_line_w or len(words) <= 2:
        lines = [all_idxs]
    else:
        mid = math.ceil(len(words) / 2)
        lines = [all_idxs[:mid], all_idxs[mid:]]

    space_w = draw.textbbox((0, 0), " ", font=font)[2] + 4
    line_h = int(font_size * 1.38)
    total_h = line_h * len(lines)
    start_y = (canvas_h - total_h) // 2

    line_layouts = []
    min_x, min_y, max_x, max_y = canvas_w, canvas_h, 0, 0
    for li, idxs in enumerate(lines):
        widths = []
        for idx in idxs:
            bb = draw.textbbox((0, 0), word_texts[idx], font=font, stroke_width=3)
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

    pad_x, pad_y = 20, 12
    draw.rounded_rectangle(
        [min_x - pad_x, min_y - pad_y, max_x + pad_x, max_y + pad_y + 6],
        radius=18,
        fill=(10, 15, 28, 170),
    )

    for items in line_layouts:
        for idx, x, y, ww in items:
            txt = word_texts[idx]
            if idx == active_idx:
                px, py = 10, 6
                draw.rounded_rectangle(
                    [x - px, y - py, x + ww + px, y + font_size + py + 3],
                    radius=12,
                    fill=(255, 212, 59, 255),
                )
                draw.text((x, y), txt, font=font, fill=(15, 30, 54, 255))
            else:
                draw.text((x + 1, y + 2), txt, font=font, fill=(0, 0, 0, 180))
                draw.text(
                    (x, y), txt, font=font,
                    fill=(255, 255, 255, 255),
                    stroke_width=3,
                    stroke_fill=(0, 0, 0, 230),
                )

    img.save(out_path, "PNG", compress_level=1)


def build_caption_concat(groups: list[dict], total_duration: float, frames_dir: Path, canvas_w: int, canvas_h: int, font_size: int) -> Path:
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
            end = max(w["end"], g_words[wi + 1]["start"]) if wi < len(g_words) - 1 else w["end"] + 0.08
            if end <= start:
                end = start + 0.05
            png_path = frames_dir / f"cap_{frame_counter:05d}.png"
            render_caption_png(g_words, wi, png_path, canvas_w, canvas_h, font_size)
            events.append((start, end, png_path))
            frame_counter += 1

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
        lines.append(f"file '{timeline[-1][0].resolve()}'")
    concat_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return concat_path


def extract_video_seg(idx: int, start: float, end: float, src: Path, seg_dir: Path, out_w: int, out_h: int) -> Path:
    dur = end - start
    out_path = seg_dir / f"seg_{idx:04d}.mkv"
    fade = min(0.015, dur / 4.0)
    afade_out_st = max(0.0, dur - fade)
    cmd = [
        "ffmpeg", "-y",
        "-ss", f"{start:.3f}", "-t", f"{dur:.3f}",
        "-i", str(src),
        "-vf", f"fps=30,scale={out_w}:{out_h}:force_original_aspect_ratio=decrease:flags=lanczos,pad={out_w}:{out_h}:(ow-iw)/2:(oh-ih)/2",
        "-af", f"highpass=f=80,afade=t=in:st=0:d={fade:.4f},afade=t=out:st={afade_out_st:.4f}:d={fade:.4f},aresample=48000",
        "-c:v", "libx264", "-preset", "ultrafast", "-crf", "17", "-pix_fmt", "yuv420p",
        "-c:a", "pcm_s16le",
        "-shortest", "-loglevel", "error",
        str(out_path),
    ]
    subprocess.run(cmd, check=True)
    return out_path


def extract_audio_seg(idx: int, start: float, end: float, src: Path, seg_dir: Path) -> Path:
    dur = end - start
    out_path = seg_dir / f"seg_{idx:04d}.wav"
    fade = min(0.015, dur / 4.0)
    afade_out_st = max(0.0, dur - fade)
    cmd = [
        "ffmpeg", "-y",
        "-ss", f"{start:.3f}", "-t", f"{dur:.3f}",
        "-i", str(src),
        "-vn",
        "-af", f"highpass=f=80,afade=t=in:st=0:d={fade:.4f},afade=t=out:st={afade_out_st:.4f}:d={fade:.4f},aresample=48000",
        "-c:a", "pcm_s16le",
        "-loglevel", "error",
        str(out_path),
    ]
    subprocess.run(cmd, check=True)
    return out_path


def build_readable_lines(caption_groups: list[dict]) -> list[dict]:
    lines = []
    cur_text = []
    cur_start = None
    cur_ts = None
    for seg in caption_groups:
        if cur_start is None:
            cur_start = seg["start"]
            cur_ts = fmt_mmss(seg["start"])
        cur_text.append(seg["text"])
        joined = " ".join(cur_text)
        if seg["text"].endswith((".", "!", "?")) or len(joined) >= 135:
            lines.append({"time": cur_ts, "seconds": round(cur_start, 2), "text": joined})
            cur_text = []
            cur_start = None
            cur_ts = None
    if cur_text and cur_start is not None:
        lines.append({"time": cur_ts, "seconds": round(cur_start, 2), "text": " ".join(cur_text)})
    return lines


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", type=Path, required=True, help="JSON config describing input, cuts, chapters, speaker, outputs")
    args = parser.parse_args()

    cfg = json.loads(args.config.read_text(encoding="utf-8"))
    src = Path(cfg["input"])
    work_dir = Path(cfg["work_dir"])
    out_media = Path(cfg["out_media"])
    out_vtt = Path(cfg["out_vtt"]) if cfg.get("out_vtt") else None
    out_poster = Path(cfg["out_poster"]) if cfg.get("out_poster") else None
    out_json = Path(cfg["out_json"])

    work_dir.mkdir(parents=True, exist_ok=True)
    out_media.parent.mkdir(parents=True, exist_ok=True)
    out_json.parent.mkdir(parents=True, exist_ok=True)

    t0 = time.time()
    info = probe_media(src)
    orig_dur = info["duration"]
    has_video = info["has_video"]
    is_vertical = info["is_vertical"]

    transcript_raw = json.loads((work_dir / "transcript_raw.json").read_text(encoding="utf-8"))
    silences = json.loads((work_dir / "silences.json").read_text(encoding="utf-8"))

    start_bound = float(cfg.get("start_bound", 0.0))
    end_bound = float(cfg.get("end_bound", orig_dur))
    drop_ranges = [(float(r[0]), float(r[1])) for r in cfg.get("drop_ranges", [])]
    min_cut_silence = float(cfg.get("min_cut_silence", 0.50))

    words = extract_clean_words(transcript_raw, start_bound, end_bound, drop_ranges)
    keep_list = build_keep_intervals(start_bound, end_bound, silences, words, drop_ranges, min_cut_silence=min_cut_silence)
    print(f"[{cfg['slug']}] Media: {'VIDEO' if has_video else 'AUDIO'} ({'vertical' if is_vertical else 'landscape'}), {len(keep_list)} segments", flush=True)

    seg_dir = work_dir / "segments"
    if seg_dir.exists():
        shutil.rmtree(seg_dir)
    seg_dir.mkdir(parents=True, exist_ok=True)

    out_w, out_h = (720, 1280) if is_vertical else (1280, 720)
    seg_paths: list[Path | None] = [None] * len(keep_list)
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        if has_video:
            futs = {
                pool.submit(extract_video_seg, i, item["start"], item["end"], src, seg_dir, out_w, out_h): i
                for i, item in enumerate(keep_list)
            }
        else:
            futs = {
                pool.submit(extract_audio_seg, i, item["start"], item["end"], src, seg_dir): i
                for i, item in enumerate(keep_list)
            }
        for fut in concurrent.futures.as_completed(futs):
            seg_paths[futs[fut]] = fut.result()

    segments_map = []
    cursor = 0.0
    seg_concat_lines = []
    for i, (item, sp) in enumerate(zip(keep_list, seg_paths)):
        assert sp is not None
        actual_dur = probe_duration(sp)
        segments_map.append({
            "index": i,
            "orig_start": item["start"],
            "orig_end": item["end"],
            "new_start": round(cursor, 3),
            "new_end": round(cursor + actual_dur, 3),
            "duration": round(actual_dur, 3),
        })
        cursor += actual_dur
        seg_concat_lines.append(f"file '{sp.resolve()}'")

    total_duration = round(cursor, 3)
    seg_list_path = seg_dir / "segments.txt"
    seg_list_path.write_text("\n".join(seg_concat_lines) + "\n", encoding="utf-8")

    remapped_words = remap_words(words, segments_map)
    caption_groups = group_words_into_captions(
        remapped_words,
        max_words=4 if is_vertical else 6,
        max_chars=26 if is_vertical else 42,
    )

    chapters = []
    for ch in cfg.get("chapters", []):
        nt = remap_time(float(ch["orig_time"]), segments_map)
        if nt is not None:
            chapters.append({"time": fmt_mmss(nt), "seconds": round(nt, 2), "label": ch["label"]})

    if out_vtt:
        vtt_lines = ["WEBVTT", ""]
        for g in caption_groups:
            vtt_lines.append(f"{fmt_vtt(g['start'])} --> {fmt_vtt(g['end'])}\n{g['text']}\n")
        out_vtt.write_text("\n".join(vtt_lines), encoding="utf-8")

    readable_lines = build_readable_lines(caption_groups)
    meta_out = {
        "slug": cfg["slug"],
        "has_video": has_video,
        "is_vertical": is_vertical,
        "duration": total_duration,
        "duration_formatted": fmt_mmss(total_duration),
        "orig_duration_formatted": fmt_mmss(orig_dur),
        "chapters": chapters,
        "transcript": readable_lines,
    }
    out_json.write_text(json.dumps(meta_out, indent=2, ensure_ascii=False), encoding="utf-8")

    if has_video:
        canvas_w = out_w
        canvas_h = 240 if is_vertical else 180
        font_size = 42 if is_vertical else 38
        cap_y = int(cfg.get("caption_y", 720 if is_vertical else 520))
        cap_concat = build_caption_concat(caption_groups, total_duration, work_dir / "captions_png", canvas_w, canvas_h, font_size)
        badge_png = render_speaker_badge(
            cfg["speaker_name"],
            cfg["speaker_role"],
            work_dir / "speaker_badge.png",
            scale=1.0 if is_vertical else 1.05,
        )
        crf = str(cfg.get("crf", 26))
        preset = str(cfg.get("preset", "fast"))
        ab = str(cfg.get("audio_bitrate", "128k"))
        cmd = [
            "ffmpeg", "-y",
            "-f", "concat", "-safe", "0", "-i", str(seg_list_path),
            "-f", "concat", "-safe", "0", "-i", str(cap_concat),
            "-i", str(badge_png),
            "-filter_complex",
            f"[0:v][1:v]overlay=x=(W-w)/2:y={cap_y}:shortest=1[vcap];"
            f"[vcap][2:v]overlay=x=32:y=56[vout];"
            f"[0:a]loudnorm=I=-14:TP=-1.5:LRA=11[aout]",
            "-map", "[vout]", "-map", "[aout]",
            "-c:v", "libx264", "-preset", preset, "-crf", crf, "-profile:v", "high", "-level", "4.0", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", ab, "-ar", "48000",
            "-movflags", "+faststart",
            "-loglevel", "error",
            str(out_media),
        ]
        subprocess.run(cmd, check=True)

        if out_poster:
            poster_t = min(10.0, max(1.0, total_duration * 0.1))
            subprocess.run([
                "ffmpeg", "-y", "-ss", f"{poster_t:.2f}",
                "-i", str(out_media), "-frames:v", "1", "-q:v", "3",
                "-loglevel", "error", str(out_poster),
            ], check=True)
    else:
        cmd = [
            "ffmpeg", "-y",
            "-f", "concat", "-safe", "0", "-i", str(seg_list_path),
            "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
            "-c:a", "aac", "-b:a", "96k", "-ar", "44100",
            "-movflags", "+faststart",
            "-loglevel", "error",
            str(out_media),
        ]
        subprocess.run(cmd, check=True)

    size_mb = out_media.stat().st_size / (1024 * 1024)
    print(f"[{cfg['slug']}] DONE in {time.time() - t0:.1f}s -> {out_media} ({size_mb:.1f} MB, {fmt_mmss(total_duration)})", flush=True)


if __name__ == "__main__":
    main()
