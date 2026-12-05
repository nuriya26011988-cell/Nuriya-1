import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  DISTRICTS,
  TOP_SCHEMES,
  WEEKLY_TREND,
  TOTAL_REPORTS,
} from "@/lib/region";

export const metadata: Metadata = {
  title: "Қызылорда өңірі — Сақ",
  description:
    "Қызылорда облысы аудандары бойынша алаяқтық схемаларының таралуы (демо деректер).",
};

const maxReports = Math.max(...DISTRICTS.map((d) => d.reports));
const maxTrend = Math.max(...WEEKLY_TREND.map((w) => w.count));

export default function RegionPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:py-8">
        <h1 className="text-3xl font-extrabold text-brand-900 sm:text-4xl">
          Қызылорда өңірі
        </h1>
        <p className="mt-2 max-w-2xl text-lg text-brand-700">
          Облыс аудандары бойынша алаяқтық схемаларының таралуы.
        </p>

        {/* ДЕМО ескертуі */}
        <div className="mt-4 rounded-xl border-2 border-warn-line bg-warn-bg px-4 py-3 text-warn-fg">
          ⚠️ <strong>Демо деректер.</strong> Бұл сандар жобаның мүмкіндігін
          көрсету үшін жасалған, нақты статистика емес.
        </div>

        {/* Жалпы сан */}
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-brand-100 bg-white p-4 text-center shadow-sm">
            <p className="text-3xl font-black text-brand-900 tabular-nums">
              {TOTAL_REPORTS}
            </p>
            <p className="text-sm text-brand-600">барлық шағым (демо)</p>
          </div>
          <div className="rounded-2xl border border-brand-100 bg-white p-4 text-center shadow-sm">
            <p className="text-3xl font-black text-brand-900 tabular-nums">
              {DISTRICTS.length}
            </p>
            <p className="text-sm text-brand-600">аудан / қала</p>
          </div>
          <div className="col-span-2 rounded-2xl border border-brand-100 bg-white p-4 text-center shadow-sm sm:col-span-1">
            <p className="text-3xl font-black text-danger-fg tabular-nums">
              +21%
            </p>
            <p className="text-sm text-brand-600">соңғы аптада өсім</p>
          </div>
        </div>

        {/* Аудандар бойынша */}
        <section className="mt-6 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-brand-900">
            Аудандар бойынша шағымдар
          </h2>
          <ul className="space-y-3">
            {DISTRICTS.map((d) => (
              <li key={d.name}>
                <div className="mb-1 flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-brand-900">{d.name}</span>
                  <span className="text-sm text-brand-600">
                    {d.reports} · {d.topScheme}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-brand-50">
                  <div
                    className="h-full rounded-full bg-brand-500"
                    style={{ width: `${(d.reports / maxReports) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Ең жиі схемалар */}
        <section className="mt-6 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-brand-900">
            Ең жиі схемалар
          </h2>
          <ul className="space-y-3">
            {TOP_SCHEMES.map((s) => (
              <li key={s.name}>
                <div className="mb-1 flex items-baseline justify-between gap-2">
                  <span className="text-brand-900">{s.name}</span>
                  <span className="text-sm font-bold text-brand-700 tabular-nums">
                    {s.share}%
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-brand-50">
                  <div
                    className="h-full rounded-full bg-brand-400"
                    style={{ width: `${s.share * 3}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Апталық тренд */}
        <section className="mt-6 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-brand-900">
            Апталық тренд
          </h2>
          <div
            className="flex items-end justify-between gap-2"
            style={{ height: 160 }}
            role="img"
            aria-label="Соңғы 7 аптадағы шағымдар санының өсуі"
          >
            {WEEKLY_TREND.map((w) => (
              <div
                key={w.week}
                className="flex flex-1 flex-col items-center justify-end gap-1"
              >
                <span className="text-xs font-bold text-brand-700 tabular-nums">
                  {w.count}
                </span>
                <div
                  className="w-full rounded-t-lg bg-brand-500 transition-all"
                  style={{ height: `${(w.count / maxTrend) * 120}px` }}
                />
                <span className="text-[0.7rem] text-brand-500">
                  {w.week.replace("-апта", "")}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-sm text-brand-600">
            апта нөмірі →
          </p>
        </section>

        <p className="mt-6 text-center text-sm text-brand-500">
          Болашақта бұл деректер нақты шағымдардан (анонимді) жиналуы мүмкін.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
