import { NextResponse } from "next/server";
import { runRules } from "@/lib/rules";
import { analyzeWithGemini } from "@/lib/gemini";
import { mergeResults } from "@/lib/merge";
import { rateLimit, getClientIp } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const maxDuration = 15;

const MAX_LEN = 3000;

export async function POST(req: Request) {
  const started = Date.now();

  // Rate limit — IP бойынша минутына 10
  const ip = getClientIp(req.headers);
  const rl = rateLimit(ip);
  if (!rl.ok) {
    return NextResponse.json(
      {
        error: `Тым көп сұраныс жібердіңіз. ${rl.retryAfter} секундтан кейін қайталап көріңіз.`,
      },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } }
    );
  }

  // Енгізуді оқу және тексеру
  let body: { text?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Сұраныс дұрыс оқылмады. Қайтадан көріңіз." },
      { status: 400 }
    );
  }

  const text = typeof body.text === "string" ? body.text.trim() : "";

  if (!text) {
    return NextResponse.json(
      { error: "Тексеру үшін хабарлама мәтінін енгізіңіз." },
      { status: 400 }
    );
  }
  if (text.length > MAX_LEN) {
    return NextResponse.json(
      {
        error: `Мәтін тым ұзын (${text.length}). Ең көбі ${MAX_LEN} таңба болуы керек.`,
      },
      { status: 400 }
    );
  }

  try {
    // 1) Ережелер — бірден, ЖИ-сіз
    const rules = runRules(text);

    // 2) ЖИ — timeout/қате болса null (сайт құламайды)
    const ai = await analyzeWithGemini(text);

    // 3) Гибрид балл
    const result = mergeResults(rules, ai, {
      text_length: text.length,
      took_ms: Date.now() - started,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("Талдау қатесі:", (err as Error)?.message || err);
    // Соңғы қорғаныс — ереже де істемесе
    return NextResponse.json(
      {
        error:
          "Талдау кезінде қате кетті. Бұл техникалық ақау — хабарламаңызға еш қатысы жоқ. Қайта көріңіз.",
      },
      { status: 500 }
    );
  }
}
