"use client";

import { useState, useRef } from "react";
import type { AnalysisResponse } from "@/lib/types";
import { EXAMPLES } from "@/lib/examples";
import ResultCard from "./ResultCard";
import LoadingState from "./LoadingState";

const MAX_LEN = 3000;
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const ALLOWED_MIME = ["image/png", "image/jpeg", "image/jpg", "image/webp"];

interface PickedImage {
  dataUrl: string; // алдын ала көрсету
  base64: string; // префикссіз
  mimeType: string;
  name: string;
}

export default function CheckForm() {
  const [text, setText] = useState("");
  const [image, setImage] = useState<PickedImage | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [analyzed, setAnalyzed] = useState("");
  const [error, setError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function pickFile(file: File) {
    setError("");
    if (!ALLOWED_MIME.includes(file.type)) {
      setError("Тек PNG, JPG немесе WEBP суретін жүктеуге болады.");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError("Сурет тым үлкен. Ең көбі 4 МБ болуы керек.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      const base64 = dataUrl.split(",")[1] || "";
      setImage({ dataUrl, base64, mimeType: file.type, name: file.name });
      setResult(null);
    };
    reader.onerror = () => setError("Суретті оқу мүмкін болмады.");
    reader.readAsDataURL(file);
  }

  async function analyze() {
    const value = text.trim();
    if (!value && !image) {
      setError("Хабарлама мәтінін енгізіңіз немесе скриншот жүктеңіз.");
      textareaRef.current?.focus();
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);
    setTimeout(
      () =>
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      50
    );

    try {
      const payload = image
        ? { image: { data: image.base64, mimeType: image.mimeType }, text: value }
        : { text: value };
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Белгісіз қате. Қайта көріңіз.");
        setLoading(false);
        return;
      }
      setResult(data as AnalysisResponse);
      setAnalyzed((data as AnalysisResponse).source_text || value);
    } catch {
      setError(
        "Серверге қосыла алмадым. Интернет байланысын тексеріп, қайта көріңіз."
      );
    } finally {
      setLoading(false);
    }
  }

  function loadExample(exampleText: string) {
    setText(exampleText);
    setImage(null);
    setResult(null);
    setError("");
    textareaRef.current?.focus();
  }

  function reset() {
    setText("");
    setImage(null);
    setResult(null);
    setError("");
    setAnalyzed("");
    textareaRef.current?.focus();
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-brand-100 bg-white p-4 shadow-sm sm:p-5">
        <label
          htmlFor="msg"
          className="mb-2 block text-lg font-bold text-brand-900"
        >
          Күдікті хабарламаны осында қойыңыз
        </label>
        <textarea
          id="msg"
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, MAX_LEN))}
          rows={5}
          placeholder="SMS, WhatsApp хабарламасын немесе сілтемені көшіріп салыңыз…"
          className="w-full resize-y rounded-xl border-2 border-brand-100 bg-brand-50/40 p-4 text-[1.05rem] text-brand-900 placeholder:text-brand-400 focus:border-brand-400 focus:bg-white focus:outline-none"
          maxLength={MAX_LEN}
          aria-describedby="counter"
        />

        {/* Сурет алдын ала көрінісі */}
        {image && (
          <div className="mt-3 flex items-center gap-3 rounded-xl border border-brand-100 bg-brand-50/60 p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.dataUrl}
              alt="Жүктелген скриншот"
              className="h-16 w-16 rounded-lg object-cover"
            />
            <span className="flex-1 truncate text-sm text-brand-700">
              {image.name}
            </span>
            <button
              type="button"
              onClick={() => setImage(null)}
              className="rounded-lg px-3 py-1 text-sm font-medium text-danger-fg hover:bg-danger-bg"
              aria-label="Суретті алып тастау"
            >
              Алып тастау
            </button>
          </div>
        )}

        <div className="mt-2 flex items-center justify-between">
          <span id="counter" className="text-sm text-brand-500 tabular-nums">
            {text.length}/{MAX_LEN}
          </span>
          {(text || image) && (
            <button
              type="button"
              onClick={reset}
              className="text-sm font-medium text-brand-600 underline underline-offset-2 hover:text-brand-800"
            >
              Тазалау
            </button>
          )}
        </div>

        {/* Скриншот жүктеу */}
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) pickFile(f);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand-200 bg-brand-50/40 px-4 py-3 font-medium text-brand-700 hover:border-brand-300 hover:bg-brand-50"
        >
          <span aria-hidden="true">📷</span> WhatsApp/SMS скриншотын жүктеу
        </button>

        <button
          type="button"
          onClick={analyze}
          disabled={loading}
          className="mt-3 w-full rounded-xl bg-brand-600 px-6 py-4 text-xl font-bold text-white shadow-sm transition hover:bg-brand-700 focus-visible:outline-brand-900 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Талдап жатырмын…" : "Тексеру"}
        </button>

        {error && (
          <p
            role="alert"
            className="mt-3 rounded-xl border border-danger-line bg-danger-bg px-4 py-3 text-danger-fg"
          >
            {error}
          </p>
        )}
      </div>

      {!loading && !result && (
        <div>
          <p className="mb-2 text-sm font-medium text-brand-700">
            Немесе мысалды басып көріңіз:
          </p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => loadExample(ex.text)}
                className={`rounded-full border px-4 py-2 text-left text-sm font-medium transition hover:shadow-sm active:scale-[0.98] ${
                  ex.kind === "safe"
                    ? "border-safe-line bg-safe-bg text-safe-fg hover:bg-white"
                    : "border-brand-200 bg-white text-brand-800 hover:bg-brand-50"
                }`}
              >
                <span aria-hidden="true">{ex.emoji}</span> {ex.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div ref={resultRef} className="scroll-mt-4">
        {loading && <LoadingState />}
        {!loading && result && (
          <ResultCard result={result} originalText={analyzed} />
        )}
      </div>
    </div>
  );
}
