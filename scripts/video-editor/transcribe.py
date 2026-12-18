#!/usr/bin/env python3
"""Transcribe video audio using mlx-whisper with word-level timestamps."""

import argparse
import json
import sys
import time
import wave
from pathlib import Path

import mlx_whisper
import numpy as np


def fmt_ts(sec: float) -> str:
    m, s = divmod(max(0.0, sec), 60.0)
    return f"{int(m):02d}:{s:05.2f}"


def detect_silences(wav_path: Path, threshold_db: float = -35.0, min_silence_sec: float = 0.45):
    """Detect silence intervals from 16kHz mono PCM WAV."""
    with wave.open(str(wav_path), "rb") as wf:
        sr = wf.getframerate()
        n_frames = wf.getnframes()
        raw = wf.readframes(n_frames)

    samples = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    win = int(sr * 0.02)  # 20ms windows
    n_wins = len(samples) // win
    if n_wins == 0:
        return []

    frames = samples[: n_wins * win].reshape(n_wins, win)
    rms = np.sqrt(np.mean(frames**2, axis=1) + 1e-12)
    db = 20.0 * np.log10(rms)
    is_silent = db < threshold_db

    silences = []
    start_idx = None
    for i, silent in enumerate(is_silent):
        if silent and start_idx is None:
            start_idx = i
        elif not silent and start_idx is not None:
            dur = (i - start_idx) * 0.02
            if dur >= min_silence_sec:
                silences.append({
                    "start": round(start_idx * 0.02, 3),
                    "end": round(i * 0.02, 3),
                    "duration": round(dur, 3),
                })
            start_idx = None

    if start_idx is not None:
        dur = (n_wins - start_idx) * 0.02
        if dur >= min_silence_sec:
            silences.append({
                "start": round(start_idx * 0.02, 3),
                "end": round(n_wins * 0.02, 3),
                "duration": round(dur, 3),
            })
    return silences


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("audio", type=Path, help="Path to 16kHz WAV audio file")
    parser.add_argument("--out-dir", type=Path, default=Path("videos/work"))
    parser.add_argument("--model", type=str, default="mlx-community/whisper-large-v3-turbo")
    parser.add_argument("--language", type=str, default=None, help="Language code (e.g. tr, en) or None for auto")
    args = parser.parse_args()

    args.out_dir.mkdir(parents=True, exist_ok=True)

    print(f"[1/2] Detecting silence intervals in {args.audio}...", flush=True)
    silences = detect_silences(args.audio)
    (args.out_dir / "silences.json").write_text(
        json.dumps(silences, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    total_silence = sum(s["duration"] for s in silences)
    print(f"      Found {len(silences)} silence gaps totaling {total_silence:.1f}s", flush=True)

    print(f"[2/2] Transcribing with {args.model} (word_timestamps=True)...", flush=True)
    t0 = time.time()
    kwargs = {
        "path_or_hf_repo": args.model,
        "word_timestamps": True,
        "condition_on_previous_text": True,
    }
    if args.language:
        kwargs["language"] = args.language

    result = mlx_whisper.transcribe(str(args.audio), **kwargs)
    dt = time.time() - t0
    print(f"      Done in {dt:.1f}s! Detected language: {result.get('language')}", flush=True)

    raw_json_path = args.out_dir / "transcript_raw.json"
    raw_json_path.write_text(json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8")

    lines = []
    for idx, seg in enumerate(result.get("segments", [])):
        lines.append(f"[{idx:03d}] [{fmt_ts(seg['start'])} -> {fmt_ts(seg['end'])}] {seg['text'].strip()}")
    raw_txt_path = args.out_dir / "transcript_raw.txt"
    raw_txt_path.write_text("\n".join(lines) + "\n", encoding="utf-8")

    print(f"Saved: {raw_json_path} and {raw_txt_path}", flush=True)


if __name__ == "__main__":
    main()
