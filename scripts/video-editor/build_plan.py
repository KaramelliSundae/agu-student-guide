#!/usr/bin/env python3
"""
Build a smart jump-cut plan (keep_plan.json) and clean Whisper word typos
from transcript_raw.json + silences.json.
"""

import json
import re
from pathlib import Path


# Start and end of actual interview (drops pre-roll setup chatter & end silence/hallucination)
INTERVIEW_START = 19.30
INTERVIEW_END = 419.45  # 06:59.45 right after "hoşçakalın."

# Silence/pause tightening parameters (Instagram Reels snappy pacing)
MAX_GAP_SEC = 0.40       # Cut any inter-word pause longer than this
PAD_BEFORE_SEC = 0.09    # Breathing room before speech starts
PAD_AFTER_SEC = 0.11     # Breathing room after speech ends
MIN_SEG_DUR = 0.25       # Avoid micro-glitches

# Specific unimportant / stumble intervals to drop (orig timestamps)
# e.g., self-correction stutter or redundant filler transitions
EXPLICIT_DROP_RANGES: list[tuple[float, float]] = [
    # Pre-roll & post-roll are already outside [INTERVIEW_START, INTERVIEW_END]
    # [034]-[035] redundant transition filler pause ("Derseniz diğer üç sorunumuza geçelim. Bu bölümle ilgili olan.")
    # We keep the transition concise by tightening silences automatically.
]

# Word-level Turkish proper noun & clear Whisper typo fixes (preserves timestamps)
WORD_FIXES = {
    "Güm": "Gül",
    "Akü": "AGÜ",
    "Agü": "AGÜ",
    "Agi": "AGÜ",
    "Agü'de": "AGÜ'de",
    "Agü'nün": "AGÜ'nün",
    "Agi'ye": "AGÜ'ye",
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
    "Anılır": "Anladım",
    "Anladın": "Anladım",
    "Beklemek": "Eklemek",
    "doktor": "doktora",
    "stajyada": "staj ya da",
    "Teycik": "Tecik",
    "Uluyamız": "hocamız",
}

PHRASE_FIXES = [
    ("ok önemliyse", "çok önemliyse"),
    ("Derseniz diğer", "Dilerseniz diğer"),
    ("sorunumuza", "sorumuza"),
]

CHAPTERS = [
    {
        "orig_time": 19.48,
        "label": {
            "tr": "Giriş ve Melisa Tecik'in akademik yolculuğu",
            "en": "Introduction & Melisa Tecik's academic journey",
        },
    },
    {
        "orig_time": 92.18,
        "label": {
            "tr": "AGÜ Yaşam ve Doğa Bilimleri Fakültesi'ni ayıran özellikler",
            "en": "What sets AGÜ Faculty of Life & Natural Sciences apart",
        },
    },
    {
        "orig_time": 203.02,
        "label": {
            "tr": "Lisans öğrencilerinin araştırma projeleri (TÜBİTAK 2209 & TÜSEB)",
            "en": "Undergraduate research projects (TÜBİTAK 2209 & TÜSEB)",
        },
    },
    {
        "orig_time": 258.02,
        "label": {
            "tr": "Yapay zeka ve biyoinformatik alanında AGÜ MBG eğitimi",
            "en": "AI and bioinformatics preparation in AGÜ MBG",
        },
    },
    {
        "orig_time": 319.06,
        "label": {
            "tr": "Not ortalaması, laboratuvar deneyimi ve kariyer yolları",
            "en": "GPA, lab experience, and career paths",
        },
    },
    {
        "orig_time": 403.00,
        "label": {
            "tr": "Kapanış ve aday öğrencilere mesaj",
            "en": "Closing & message to prospective students",
        },
    },
]


def clean_word(text: str) -> str:
    stripped = text.strip()
    # Preserve leading/trailing punctuation
    m = re.match(r"^([^\wğüşöçıİĞÜŞÖÇ]*)(.*?)([^\wğüşöçıİĞÜŞÖÇ]*)$", stripped)
    if not m:
        return stripped
    pre, core, post = m.groups()
    if core in WORD_FIXES:
        core = WORD_FIXES[core]
    elif core == "sorunumuza":
        core = "sorumuza"
    return f"{pre}{core}{post}"


def main():
    work_dir = Path("videos/work")
    raw = json.loads((work_dir / "transcript_raw.json").read_text(encoding="utf-8"))

    # 1. Clean words & collect all active speech words within interview bounds
    cleaned_segments = []
    speech_words = []
    for seg in raw.get("segments", []):
        new_words = []
        for w in seg.get("words", []):
            ws = float(w["start"])
            we = float(w["end"])
            if we < INTERVIEW_START or ws > INTERVIEW_END:
                continue
            mid = 0.5 * (ws + we)
            if any(ds <= mid <= de for ds, de in EXPLICIT_DROP_RANGES):
                continue
            w_clean = dict(w)
            w_clean["word"] = clean_word(w["word"])
            new_words.append(w_clean)
            speech_words.append((ws, we, w_clean["word"]))

        # Fix two-word phrases like "ok önemliyse" -> "çok önemliyse"
        for i in range(len(new_words) - 1):
            pair = f"{new_words[i]['word']} {new_words[i+1]['word']}"
            if pair.startswith("ok önemliyse"):
                new_words[i]["word"] = "çok"
            elif pair.startswith("Derseniz diğer"):
                new_words[i]["word"] = "Dilerseniz"

        if new_words:
            seg_copy = dict(seg)
            seg_copy["words"] = new_words
            seg_copy["text"] = " ".join(w["word"] for w in new_words)
            cleaned_segments.append(seg_copy)

    cleaned_transcript = dict(raw)
    cleaned_transcript["segments"] = cleaned_segments
    (work_dir / "transcript_clean.json").write_text(
        json.dumps(cleaned_transcript, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    # 2. Start from [INTERVIEW_START, INTERVIEW_END] and subtract ONLY true silences
    #    that do NOT overlap any spoken Whisper word (prevents clipping soft speech!).
    silences = json.loads((work_dir / "silences.json").read_text(encoding="utf-8"))
    cut_ranges: list[tuple[float, float]] = list(EXPLICIT_DROP_RANGES)

    # Protect every spoken word with a small safety margin
    word_spans = [(ws - 0.06, we + 0.06) for ws, we, _ in speech_words]

    for sil in silences:
        s_start = float(sil["start"])
        s_end = float(sil["end"])
        if s_end <= INTERVIEW_START or s_start >= INTERVIEW_END:
            continue
        # Subtract all protected word spans from [s_start + 0.08, s_end - 0.08]
        free_pieces = [(s_start + 0.08, s_end - 0.08)]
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
            if (pe - ps) >= 0.30:
                cut_ranges.append((ps, pe))

    # Merge overlapping cut ranges
    cut_ranges.sort()
    merged_cuts: list[list[float]] = []
    for cs, ce in cut_ranges:
        if not merged_cuts or cs > merged_cuts[-1][1]:
            merged_cuts.append([cs, ce])
        else:
            merged_cuts[-1][1] = max(merged_cuts[-1][1], ce)

    # Invert cut ranges inside [INTERVIEW_START, INTERVIEW_END] to get keep intervals
    intervals: list[list[float]] = []
    cur = INTERVIEW_START
    for cs, ce in merged_cuts:
        if ce <= cur:
            continue
        if cs >= INTERVIEW_END:
            break
        if cs > cur:
            intervals.append([cur, min(cs, INTERVIEW_END)])
        cur = max(cur, min(ce, INTERVIEW_END))
    if cur < INTERVIEW_END:
        intervals.append([cur, INTERVIEW_END])

    # Filter out tiny artifacts and round
    keep = [
        {"start": round(s, 3), "end": round(e, 3)}
        for s, e in intervals
        if (e - s) >= MIN_SEG_DUR
    ]

    orig_dur = 422.47
    new_dur = sum(x["end"] - x["start"] for x in keep)
    removed = orig_dur - new_dur

    plan = {
        "orig_duration": orig_dur,
        "estimated_edited_duration": round(new_dur, 2),
        "removed_seconds": round(removed, 2),
        "keep": keep,
        "chapters": CHAPTERS,
    }
    (work_dir / "keep_plan.json").write_text(
        json.dumps(plan, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    print(f"Original duration : {orig_dur:.1f}s (07:02)")
    print(f"Edited duration   : {new_dur:.1f}s ({int(new_dur//60):02d}:{int(new_dur%60):02d})")
    print(f"Removed           : {removed:.1f}s ({removed/orig_dur*100:.1f}% tighter!)")
    print(f"Kept segments     : {len(keep)} jump-cut clips")


if __name__ == "__main__":
    main()
