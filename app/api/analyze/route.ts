import { NextResponse } from "next/server";
import { runRules } from "@/lib/rules";
import { analyzeWithGemini, geminiConfigured } from "@/lib/gemini";
import { mergeResults } from "@/lib/merge";
import { rateLimit, getClientIp } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const maxDuration = 20;

const MAX_LEN = 3000;
const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 МБ
const ALLOWED_MIME = ["image/png", "image/jpeg", "image/jpg", "image/webp"];

interface ImagePayload {
  data?: unknown;
  mimeType?: unknown;
}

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

  // Енгізуді оқу
  let body: { text?: unknown; image?: ImagePayload };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Сұраныс дұрыс оқылмады. Қайтадан көріңіз." },
      { status: 400 }
    );
  }

  const text = typeof body.text === "string" ? body.text.trim() : "";
  const img = body.image;
  const hasImage =
    img &&
    typeof img.data === "string" &&
    typeof img.mimeType === "string" &&
    img.data.length > 0;

  try {
    // ===== СУРЕТ режимі =====
    if (hasImage) {
      const mimeType = String(img!.mimeType);
      const data = String(img!.data);

      if (!ALLOWED_MIME.includes(mimeType)) {
        return NextResponse.json(
          { error: "Тек PNG, JPG немесе WEBP суретін жүктеуге болады." },
          { status: 400 }
        );
      }
      // base64 ≈ 4/3 өлшем
      if (data.length * 0.75 > MAX_IMAGE_BYTES) {
        return NextResponse.json(
          { error: "Сурет тым үлкен. Ең көбі 4 МБ болуы керек." },
          { status: 400 }
        );
      }
      if (!geminiConfigured()) {
        return NextResponse.json(
          {
            error:
              "Суретті оқу үшін ЖИ қажет, бірақ ол қазір қолжетімді емес. Хабарлама мәтінін қолмен теріп көріңіз.",
          },
          { status: 503 }
        );
      }

      const ai = await analyzeWithGemini("", { data, mimeType });
      if (!ai) {
        return NextResponse.json(
          {
            error:
              "Суретті талдау сәтсіз аяқталды. Қайта көріңіз немесе мәтінді қолмен теріңіз.",
          },
          { status: 502 }
        );
      }

      const extracted = (ai.extracted_text || "").trim();
      const rules = runRules(extracted);
      const result = mergeResults(rules, ai, extracted, {
        text_length: extracted.length,
        took_ms: Date.now() - started,
        from_image: true,
      });
      return NextResponse.json(result, { status: 200 });
    }

    // ===== МӘТІН режимі =====
    if (!text) {
      return NextResponse.json(
        { error: "Тексеру үшін хабарлама мәтінін енгізіңіз немесе сурет жүктеңіз." },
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

    const rules = runRules(text);
    const ai = await analyzeWithGemini(text);
    const result = mergeResults(rules, ai, text, {
      text_length: text.length,
      took_ms: Date.now() - started,
      from_image: false,
    });
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("Талдау қатесі:", (err as Error)?.message || err);
    return NextResponse.json(
      {
        error:
          "Талдау кезінде қате кетті. Бұл техникалық ақау — хабарламаңызға еш қатысы жоқ. Қайта көріңіз.",
      },
      { status: 500 }
    );
  }
}
