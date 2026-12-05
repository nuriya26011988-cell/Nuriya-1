"use client";

import type { Verdict } from "@/lib/types";

const COLORS: Record<Verdict, string> = {
  safe: "#176b34",
  suspicious: "#8a5a00",
  scam: "#9b1c17",
};

// Риск шкаласы — 0–100 балл. Тек түске сүйенбейді: сан да, белгі де көрінеді.
export default function RiskMeter({
  score,
  verdict,
}: {
  score: number;
  verdict: Verdict;
}) {
  const color = COLORS[verdict];
  return (
    <div className="w-full">
      <div className="mb-1 flex items-end justify-between">
        <span className="text-sm font-medium text-brand-800">
          Қауіп деңгейі
        </span>
        <span className="text-2xl font-extrabold tabular-nums" style={{ color }}>
          {score}
          <span className="text-base font-semibold text-brand-700">/100</span>
        </span>
      </div>
      <div
        className="relative h-4 w-full overflow-hidden rounded-full bg-brand-100"
        role="progressbar"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Қауіп деңгейі ${score} ұпай, 100-ден`}
      >
        <div
          className="h-full rounded-full transition-[width] duration-700 ease-out"
          style={{ width: `${score}%`, backgroundColor: color }}
        />
      </div>
      <div className="mt-1 flex justify-between text-xs text-brand-600">
        <span>Қауіпсіз</span>
        <span>Күдікті</span>
        <span>Алаяқтық</span>
      </div>
    </div>
  );
}
