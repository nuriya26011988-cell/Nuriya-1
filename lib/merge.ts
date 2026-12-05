// Гибрид балл — ережелер қозғалтқышы + ЖИ нәтижесін біріктіреді.
// ЖИ болмаса (timeout/қате) — тек ережелер нәтижесі қолданылады.

import type {
  AiResult,
  AnalysisResponse,
  RedFlag,
  RulesResult,
  Verdict,
} from "./types";
import { rulesVerdict } from "./rules";

function scoreToVerdict(score: number): Verdict {
  if (score >= 60) return "scam";
  if (score >= 25) return "suspicious";
  return "safe";
}

// Ережелердегі белгілерді «red flag» ретінде пайдалану (quote болса)
function rulesToRedFlags(rules: RulesResult): RedFlag[] {
  return rules.hits
    .filter((h) => h.quote && h.weight > 0)
    .map((h) => ({
      quote: h.quote as string,
      reason_kk: h.note_kk,
      source: "rules" as const,
    }));
}

// Екі тізімдегі red_flag-терді біріктіру (quote бойынша қайталануды алып тастау)
function mergeRedFlags(a: RedFlag[], b: RedFlag[]): RedFlag[] {
  const seen = new Set<string>();
  const out: RedFlag[] = [];
  for (const f of [...a, ...b]) {
    const key = f.quote.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(f);
  }
  return out;
}

const FALLBACK_ACTIONS = [
  "SMS-кодты, CVV, PIN немесе құпия сөзді ЕШКІМГЕ айтпаңыз.",
  "Банкке немесе мекемеге картаңыздың артындағы ресми нөмірмен ӨЗІҢІЗ хабарласыңыз.",
  "Хабардағы сілтемеге баспаңыз, ақша аудармаңыз.",
  "Егер алданып қалсаңыз — дереу 102-ге (полиция) хабарласыңыз.",
];

export function mergeResults(
  rules: RulesResult,
  ai: AiResult | null,
  sourceText: string,
  meta: { text_length: number; took_ms: number; from_image: boolean }
): AnalysisResponse {
  const rulesFlags = rulesToRedFlags(rules);

  if (!ai) {
    // ЖИ жоқ — тек ережелер
    const score = rules.score;
    const verdict = scoreToVerdict(score);
    return {
      verdict,
      risk_score: score,
      scheme_type:
        rules.hits.length > 0 ? "ережелер бойынша анықталды" : "белгісіз",
      explanation_kk: buildRulesExplanation(rules, verdict),
      actions_kk: FALLBACK_ACTIONS,
      red_flags: rulesFlags,
      rules: { score: rules.score, hits: rules.hits },
      ai: {
        used: false,
        risk_score: null,
        note_kk:
          "ЖИ талдауы қазір қолжетімді емес (кілт жоқ немесе уақыт бітті) — нәтиже тек ережелер қозғалтқышына негізделген.",
      },
      source_text: sourceText,
      meta,
    };
  }

  // Гибрид балл: ережелер мен ЖИ-дің ең жоғарғысына салмақ береміз,
  // бірақ екеуі де жоғары болса — қорытынды одан да сенімді.
  const combined = Math.round(
    Math.max(rules.score, ai.risk_score) * 0.7 +
      Math.min(rules.score, ai.risk_score) * 0.3
  );
  const score = Math.max(0, Math.min(100, combined));
  const verdict = scoreToVerdict(score);

  return {
    verdict,
    risk_score: score,
    scheme_type: ai.scheme_type || "белгісіз",
    explanation_kk: ai.explanation_kk || buildRulesExplanation(rules, verdict),
    actions_kk: ai.actions_kk.length > 0 ? ai.actions_kk : FALLBACK_ACTIONS,
    red_flags: mergeRedFlags(ai.red_flags, rulesFlags),
    rules: { score: rules.score, hits: rules.hits },
    ai: {
      used: true,
      risk_score: ai.risk_score,
      note_kk: `ЖИ бұл хабарды «${verdictLabel(ai.verdict)}» деп бағалады (${ai.risk_score}/100).`,
    },
    source_text: sourceText,
    meta,
  };
}

function verdictLabel(v: Verdict): string {
  if (v === "scam") return "алаяқтық";
  if (v === "suspicious") return "күдікті";
  return "қауіпсіз";
}

function buildRulesExplanation(rules: RulesResult, verdict: Verdict): string {
  if (rules.hits.length === 0) {
    return "Бұл хабарламадан алаяқтыққа тән айқын белгілер табылмады. Дегенмен, бейтаныс жіберушіге абай болыңыз.";
  }
  const top = rules.hits
    .filter((h) => h.weight > 0)
    .slice(0, 3)
    .map((h) => h.note_kk);
  const lead =
    verdict === "scam"
      ? "Бұл хабарлама алаяқтыққа өте ұқсайды."
      : verdict === "suspicious"
        ? "Бұл хабарламада күдікті белгілер бар."
        : "Хабарламада назар аударарлық белгілер бар.";
  return `${lead} ${top.join(" ")}`;
}

export { rulesVerdict };
