export default function SiteFooter() {
  return (
    <footer className="border-t border-brand-100 bg-white/50">
      <div className="mx-auto w-full max-w-2xl px-4 py-6 text-center text-sm text-brand-600">
        <p className="font-medium text-brand-800">
          🔒 Хабарламаларыңыз сақталмайды, дербес деректеріңіз
          жиналмайды.
        </p>
        <p className="mt-2">
          «Сақ» — INNOFEST Qyzylorda 2026 жобасы. Алаяқтыққа қарсы қазақша ЖИ
          көмекші.
        </p>
        <p className="mt-2 text-brand-500">
          Алданып қалсаңыз немесе күмәніңіз болса — полицияға{" "}
          <a href="tel:102" className="font-semibold text-brand-700 underline">
            102
          </a>{" "}
          нөміріне хабарласыңыз.
        </p>
      </div>
    </footer>
  );
}
