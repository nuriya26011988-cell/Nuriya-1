import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Жоба туралы — Сақ",
  description:
    "«Сақ» жобасының архитектурасы, ЖИ рөлі және команда өзі жасаған бөліктері.",
};

const COLUMNS = [
  {
    icon: "🧩",
    title: "Дайын алынғаны",
    tint: "border-brand-100 bg-white",
    items: [
      "Next.js (App Router) — веб-қаңқа",
      "TypeScript — типтік қауіпсіздік",
      "Tailwind CSS — стиль",
      "Google Gemini API (@google/genai)",
      "Golos Text шрифті (қазақ әріптері)",
      "Vercel — хостинг",
    ],
  },
  {
    icon: "🤖",
    title: "ЖИ атқаратын міндет",
    tint: "border-brand-200 bg-brand-50",
    items: [
      "Мәтінді мағынасы бойынша түсіну",
      "Ережелер байқамайтын нәзік белгілерді табу",
      "Мәтіннен дәл қауіп үзінділерін бөлу",
      "Егде адам түсінетін қазақша түсіндірме",
      "Нақты «не істеу керек» қадамдарын жазу",
      "Структуралық JSON (responseSchema) қайтару",
    ],
  },
  {
    icon: "🛠️",
    title: "Команда өзі жасағаны",
    tint: "border-brand-100 bg-white",
    items: [
      "Ережелер қозғалтқышы (12+ ереже, салмақтар)",
      "Гибрид балл жүйесі (ережелер + ЖИ)",
      "Қазақша промпттар мен JSON схема",
      "Промпт-инъекцияға қарсы қорғаныс",
      "Бүкіл интерфейс пен UX (мобильді)",
      "Қазақша деректер жиыны мен мысалдар",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:py-8">
        <h1 className="text-3xl font-extrabold text-brand-900 sm:text-4xl">
          Жоба туралы
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-brand-700">
          «Сақ» — Қызылорда тұрғындарын (әсіресе егде адамдарды) алаяқтықтан
          қорғайтын қазақша ЖИ көмекші. Төменде нені дайын алғанымыз, ЖИ нені
          істейтіні және команда нені өзі жасағаны анық бөлінген.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {COLUMNS.map((c) => (
            <section
              key={c.title}
              className={`rounded-2xl border-2 p-5 shadow-sm ${c.tint}`}
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="text-2xl" aria-hidden="true">
                  {c.icon}
                </span>
                <h2 className="text-lg font-bold text-brand-900">{c.title}</h2>
              </div>
              <ul className="space-y-2">
                {c.items.map((it) => (
                  <li key={it} className="flex gap-2 text-brand-800">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Архитектура */}
        <section className="mt-6 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-xl font-bold text-brand-900">
            Қалай жұмыс істейді
          </h2>
          <ol className="space-y-3">
            {[
              "Қолданушы күдікті хабарламаны енгізеді.",
              "Сервер ЕКІ талдауды қатар жүргізеді: ережелер қозғалтқышы (бірден) және Gemini ЖИ (мағыналық).",
              "Нәтижелер гибрид баллға біріктіріледі.",
              "Егер ЖИ жауап бермесе (8с timeout немесе қате) — тек ережелер нәтижесі көрсетіледі, сайт құламайды.",
              "Қолданушы вердикт, себеп және нақты қадамдарды қазақша көреді.",
            ].map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-brand-800">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Құпиялылық */}
        <section className="mt-6 rounded-2xl border-2 border-brand-200 bg-brand-50 p-5">
          <h2 className="mb-2 flex items-center gap-2 text-xl font-bold text-brand-900">
            <span aria-hidden="true">🔒</span> Құпиялылық
          </h2>
          <ul className="space-y-2 text-brand-800">
            <li>• Хабарламалар серверде сақталмайды.</li>
            <li>• Дербес деректер жиналмайды, бөлінбейді.</li>
            <li>
              • Gemini API кілті тек серверде тұрады, қолданушыға ешқашан
              шықпайды.
            </li>
            <li>• Талдау аяқталған соң мәтін жадтан жоғалады.</li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
