"use client";

import { useState } from "react";
import { GAME_QUESTIONS } from "@/lib/game";

export default function Game() {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(boolean | null)[]>(
    Array(GAME_QUESTIONS.length).fill(null)
  );
  const [picked, setPicked] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);

  const q = GAME_QUESTIONS[idx];
  const total = GAME_QUESTIONS.length;
  const score = answers.filter(
    (a, i) => a !== null && a === GAME_QUESTIONS[i].isScam
  ).length;

  function choose(isScamGuess: boolean) {
    if (picked !== null) return;
    setPicked(isScamGuess);
    const next = [...answers];
    next[idx] = isScamGuess;
    setAnswers(next);
  }

  function nextQuestion() {
    if (idx + 1 >= total) {
      setFinished(true);
    } else {
      setIdx(idx + 1);
      setPicked(null);
    }
  }

  function restart() {
    setIdx(0);
    setAnswers(Array(total).fill(null));
    setPicked(null);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((score / total) * 100);
    const msg =
      pct >= 80
        ? "Керемет! Сіз алаяқтықты жақсы ажыратасыз."
        : pct >= 50
          ? "Жаман емес! Бірақ кейбір белгілерге назар аударыңыз."
          : "Абай болыңыз — алаяқтар дәл осыны пайдаланады. Белгілерді еске сақтаңыз.";
    return (
      <div className="animate-fade-up space-y-5">
        <div className="rounded-2xl border-2 border-brand-200 bg-brand-50 p-6 text-center">
          <p className="text-brand-700">Нәтижеңіз</p>
          <p className="my-2 text-5xl font-black text-brand-900 tabular-nums">
            {score}
            <span className="text-2xl text-brand-600">/{total}</span>
          </p>
          <p className="text-lg text-brand-800">{msg}</p>
          <button
            onClick={restart}
            className="mt-4 rounded-xl bg-brand-600 px-6 py-3 text-lg font-bold text-white hover:bg-brand-700"
          >
            Қайта ойнау
          </button>
        </div>

        {/* Әр жауаптың талдауы */}
        <div className="space-y-3">
          {GAME_QUESTIONS.map((gq, i) => {
            const correct = answers[i] === gq.isScam;
            return (
              <div
                key={gq.id}
                className={`rounded-xl border-2 p-4 ${
                  correct
                    ? "border-safe-line bg-safe-bg"
                    : "border-danger-line bg-danger-bg"
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  <span>{correct ? "✓ Дұрыс" : "✕ Қате"}</span>
                  <span className="ml-auto rounded-full bg-white/70 px-2 py-0.5 text-brand-800">
                    {gq.isScam ? "Алаяқ" : "Қалыпты"}
                  </span>
                </div>
                <p className="mt-2 text-sm text-brand-900">“{gq.text}”</p>
                <p className="mt-2 text-sm text-brand-700">{gq.explanation_kk}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const isCorrect = picked !== null && picked === q.isScam;

  return (
    <div className="space-y-5">
      {/* Прогресс */}
      <div className="flex items-center gap-3">
        <div
          className="h-2 flex-1 overflow-hidden rounded-full bg-brand-100"
          role="progressbar"
          aria-valuenow={idx + 1}
          aria-valuemin={1}
          aria-valuemax={total}
        >
          <div
            className="h-full rounded-full bg-brand-500 transition-all"
            style={{ width: `${((idx + 1) / total) * 100}%` }}
          />
        </div>
        <span className="text-sm font-medium text-brand-700 tabular-nums">
          {idx + 1}/{total}
        </span>
      </div>

      {/* Хабарлама */}
      <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
        <p className="mb-1 text-sm font-medium text-brand-600">
          Бұл хабарлама — алаяқ па, қалыпты ма?
        </p>
        <p className="rounded-xl bg-brand-50/60 p-4 text-[1.05rem] text-brand-900">
          {q.text}
        </p>
      </div>

      {/* Таңдау */}
      {picked === null ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => choose(true)}
            className="rounded-xl border-2 border-danger-line bg-danger-bg px-4 py-5 text-lg font-bold text-danger-fg hover:shadow-sm active:scale-[0.98]"
          >
            🚨 Алаяқ
          </button>
          <button
            onClick={() => choose(false)}
            className="rounded-xl border-2 border-safe-line bg-safe-bg px-4 py-5 text-lg font-bold text-safe-fg hover:shadow-sm active:scale-[0.98]"
          >
            ✅ Қалыпты
          </button>
        </div>
      ) : (
        <div className="animate-fade-up space-y-3">
          <div
            className={`rounded-xl border-2 p-4 ${
              isCorrect
                ? "border-safe-line bg-safe-bg"
                : "border-danger-line bg-danger-bg"
            }`}
            aria-live="polite"
          >
            <p className="font-bold text-brand-900">
              {isCorrect ? "✓ Дұрыс!" : "✕ Қате."}{" "}
              {q.isScam ? "Бұл — алаяқтық." : "Бұл — қалыпты хабар."}
            </p>
            <p className="mt-1 text-brand-800">{q.explanation_kk}</p>
          </div>
          <button
            onClick={nextQuestion}
            className="w-full rounded-xl bg-brand-600 px-6 py-4 text-lg font-bold text-white hover:bg-brand-700"
          >
            {idx + 1 >= total ? "Нәтижені көру" : "Келесі →"}
          </button>
        </div>
      )}
    </div>
  );
}
