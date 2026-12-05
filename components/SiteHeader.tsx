import Link from "next/link";

// Навигация 2-кезеңде беттер жасалған соң толтырылады (NAV_LINKS).
export const NAV_LINKS: { href: string; label: string }[] = [];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-brand-100 bg-[var(--bg)]/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-2xl items-center gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-lg font-black text-white"
            aria-hidden="true"
          >
            С
          </span>
          <div className="leading-none">
            <span className="text-xl font-extrabold text-brand-900">Сақ</span>
          </div>
        </Link>
        {NAV_LINKS.length > 0 && (
          <nav
            className="ml-auto flex items-center gap-1 overflow-x-auto text-sm"
            aria-label="Негізгі мәзір"
          >
            {NAV_LINKS.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="whitespace-nowrap rounded-lg px-2.5 py-1.5 font-medium text-brand-700 hover:bg-brand-50 hover:text-brand-900"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        )}
        <span className="ml-auto rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
          алаяқтыққа қарсы
        </span>
      </div>
    </header>
  );
}
