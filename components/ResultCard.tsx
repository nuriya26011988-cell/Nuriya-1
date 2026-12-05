"use client";

import type { AnalysisResponse, Verdict } from "@/lib/types";
import RiskMeter from "./RiskMeter";
import HighlightedText from "./HighlightedText";

const VERDICT_META: Record<
  Verdict,
  {
    label: string;
    icon: string;
    box: string;
    chip: string;
    desc: string;
  }
> = {
  safe: {
    label: "Қауіпсіз сияқты",
    icon: "✓",
    box: "bg-safe-bg border-safe-line",
    chip: "bg-safe-fg text-white",
    desc: "Алаяқтыққа тән айқын белгі табылмады.",
  },
  suspicious: {
    label: "Күдікті — абай болыңыз",
    icon: "!",
    box: "bg-warn-bg border-warn-line",
    chip: "bg-warn-fg text-white",
    desc: "Бірнеше күдікті белгі бар. Асықпаңыз, тексеріңіз.",
  },
  scam: {
    label: "Қауіпті — алаяқтық!",
    icon: "✕",
    box: "bg-danger-bg border-danger-line",
    chip: "bg-danger-fg text-white",
    desc: "Бұл хабарлама алаяқтыққа өте ұқсайды. Жауап бермеңіз.",
  },
};

export default function ResultCard({
  result,
  originalText,
}: {
  result: AnalysisResponse;
  originalText: string;
}) {
  const meta = VERDICT_META[result.verdict];
  const positiveHits = result.rules.hits.filter((h) => h.weight > 0);
  const safeHits = result.rules.hits.filter((h) => h.weight <= 0);

  return (
    <div
      className="animate-fade-up space-y-5"
      aria-live="polite"
    >
      {/* Үлкен вердикт */}
      <div className={`rounded-2xl border-2 p-5 ${meta.box}`}>
        <div className="flex items-center gap-4">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-3xl font-black ${meta.chip}`}
            aria-hidden="true"
          >
            {meta.icon}
          </div>
          <div>
            <h2 className="text-2xl font-extrabold leading-tight text-brand-900">
              {meta.label}
            </h2>
            <p className="mt-0.5 text-brand-800">{meta.desc}</p>
          </div>
        </div>
        <div className="mt-4">
          <RiskMeter score={result.risk_score} verdict={result.verdict} />
        </div>
      </div>

      {/* Түсіндірме */}
      <section className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
        <h3 className="mb-2 text-lg font-bold text-brand-900">
          Неге бұлай деп ойлаймыз
        </h3>
        <p className="text-brand-800">{result.explanation_kk}</p>
        {result.scheme_type && result.scheme_type !== "белгісіз" && (
          <p className="mt-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
            Схема түрі: {result.scheme_type}
          </p>
        )}
      </section>

      {/* Бастапқы мәтін — қауіп үзінділері боялған */}
      <section className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
        <h3 className="mb-2 text-lg font-bold text-brand-900">
          Хабарламадағы қауіп белгілері
        </h3>
        {result.meta.from_image && (
          <p className="mb-2 inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
            📷 Суреттен оқылған мәтін
          </p>
        )}
        <p className="mb-3 text-sm text-brand-600">
          Боялған сөздерге түртіп/басып көріңіз — неге қауіпті екені шығады.
        </p>
        <div className="rounded-xl bg-brand-50/60 p-4 text-[1.05rem]">
          <HighlightedText text={originalText} flags={result.red_flags} />
        </div>
        {result.red_flags.length === 0 && (
          <p className="mt-3 text-sm text-brand-600">
            Бөлектенетін нақты қауіп үзіндісі табылмады.
          </p>
        )}
      </section>

      {/* Не істеу керек */}
      <section className="rounded-2xl border-2 border-brand-200 bg-brand-50 p-5">
        <h3 className="mb-3 text-lg font-bold text-brand-900">
          Дәл қазір не істеу керек
        </h3>
        <ul className="space-y-2">
          {result.actions_kk.map((a, i) => (
            <li key={i} className="flex gap-3">
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <span className="text-brand-900">{a}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Ережелер не тапты / ЖИ не тапты */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Ережелер */}
        <section className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-xl" aria-hidden="true">
              📋
            </span>
            <h3 className="text-base font-bold text-brand-900">
              Ережелер не тапты
            </h3>
            <span className="ml-auto rounded-full bg-brand-50 px-2 py-0.5 text-sm font-bold text-brand-700 tabular-nums">
              {result.rules.score}/100
            </span>
          </div>
          {positiveHits.length > 0 ? (
            <ul className="space-y-2 text-sm">
              {positiveHits.map((h) => (
                <li key={h.id} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-danger-fg" />
                  <span className="text-brand-800">{h.note_kk}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-brand-600">
              {safeHits.length > 0
                ? safeHits[0].note_kk
                : "Ережелер бойынша қауіп белгісі табылмады."}
            </p>
          )}
        </section>

        {/* ЖИ */}
        <section className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-xl" aria-hidden="true">
              🤖
            </span>
            <h3 className="text-base font-bold text-brand-900">ЖИ не тапты</h3>
            {result.ai.used && result.ai.risk_score !== null && (
              <span className="ml-auto rounded-full bg-brand-50 px-2 py-0.5 text-sm font-bold text-brand-700 tabular-nums">
                {result.ai.risk_score}/100
              </span>
            )}
          </div>
          <p className="mb-3 text-sm text-brand-800">{result.ai.note_kk}</p>
          {result.ai.used ? (
            <ul className="space-y-2 text-sm">
              {result.red_flags
                .filter((f) => f.source === "ai")
                .slice(0, 5)
                .map((f, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    <span className="text-brand-800">{f.reason_kk}</span>
                  </li>
                ))}
            </ul>
          ) : (
            <p className="text-sm text-brand-600">
              Нәтиже тек ережелер қозғалтқышына негізделді.
            </p>
          )}
        </section>
      </div>

      <p className="pt-1 text-center text-xs text-brand-500">
        «Сақ» — көмекші құрал. Күмәніңіз болса, банкке/мекемеге ресми нөмірмен
        өзіңіз хабарласыңыз.
      </p>
    </div>
  );
}
