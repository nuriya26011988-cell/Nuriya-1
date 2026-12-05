"use client";

import type { RedFlag } from "@/lib/types";

interface Range {
  start: number;
  end: number;
  reason: string;
}

// Бастапқы мәтін ішінен red_flag үзінділерін тауып, бояп көрсетеді.
// Үстіне апарса/басса — себебі (title) шығады.
export default function HighlightedText({
  text,
  flags,
}: {
  text: string;
  flags: RedFlag[];
}) {
  const lower = text.toLowerCase();
  const ranges: Range[] = [];

  for (const f of flags) {
    const q = (f.quote || "").trim();
    if (q.length < 2) continue;
    const idx = lower.indexOf(q.toLowerCase());
    if (idx === -1) continue;
    ranges.push({ start: idx, end: idx + q.length, reason: f.reason_kk });
  }

  // Басталуы бойынша сұрыптап, қабаттасуды алып тастау
  ranges.sort((a, b) => a.start - b.start || b.end - a.end);
  const clean: Range[] = [];
  let lastEnd = -1;
  for (const r of ranges) {
    if (r.start >= lastEnd) {
      clean.push(r);
      lastEnd = r.end;
    }
  }

  if (clean.length === 0) {
    return <span className="whitespace-pre-wrap">{text}</span>;
  }

  const parts: React.ReactNode[] = [];
  let cursor = 0;
  clean.forEach((r, i) => {
    if (r.start > cursor) {
      parts.push(
        <span key={`t${i}`}>{text.slice(cursor, r.start)}</span>
      );
    }
    parts.push(
      <mark
        key={`m${i}`}
        className="flag"
        title={r.reason}
        tabIndex={0}
        aria-label={`Қауіп белгісі: ${text.slice(r.start, r.end)}. ${r.reason}`}
      >
        {text.slice(r.start, r.end)}
      </mark>
    );
    cursor = r.end;
  });
  if (cursor < text.length) {
    parts.push(<span key="end">{text.slice(cursor)}</span>);
  }

  return <span className="whitespace-pre-wrap leading-relaxed">{parts}</span>;
}
