"use client";

import { useState, useRef } from "react";
import type { AnalysisResponse } from "@/lib/types";
import { EXAMPLES } from "@/lib/examples";
import ResultCard from "./ResultCard";
import LoadingState from "./LoadingState";

const MAX_LEN = 3000;

export default function CheckForm() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [analyzed, setAnalyzed] = useState(""); // талданған мәтін (нәтижемен сәйкес)
  const [error, setError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  async function analyze() {
    const value = text.trim();
    if (!value) {
      setError("Алдымен тексерілетін хабарлама мәтінін енгізіңіз.");
      textareaRef.current?.focus();
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);
    // Нәтижеге жұмсақ айналдыру
    setTimeout(
      () => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      50
    );

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: value }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Белгісіз қате. Қайта көріңіз.");
        setLoading(false);
        return;
      }
      setResult(data as AnalysisResponse);
      setAnalyzed(value);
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
    setResult(null);
    setError("");
    textareaRef.current?.focus();
  }

  function reset() {
    setText("");
    setResult(null);
    setError("");
    setAnalyzed("");
    textareaRef.current?.focus();
  }

  return (
    <div className="space-y-6">
      {/* Енгізу өрісі */}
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
        <div className="mt-2 flex items-center justify-between">
          <span id="counter" className="text-sm text-brand-500 tabular-nums">
            {text.length}/{MAX_LEN}
          </span>
          {text && (
            <button
              type="button"
              onClick={reset}
              className="text-sm font-medium text-brand-600 underline underline-offset-2 hover:text-brand-800"
            >
              Тазалау
            </button>
          )}
        </div>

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

      {/* Дайын мысалдар */}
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

      {/* Нәтиже / жүктелу */}
      <div ref={resultRef} className="scroll-mt-4">
        {loading && <LoadingState />}
        {!loading && result && (
          <ResultCard result={result} originalText={analyzed} />
        )}
      </div>
    </div>
  );
}
