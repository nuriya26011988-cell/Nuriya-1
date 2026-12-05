import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <span className="text-5xl" aria-hidden="true">
        🔍
      </span>
      <h1 className="text-2xl font-extrabold text-brand-900">Бет табылмады</h1>
      <p className="max-w-md text-brand-700">
        Бұл бет жоқ немесе көшірілген.
      </p>
      <Link
        href="/"
        className="rounded-xl bg-brand-600 px-6 py-3 text-lg font-bold text-white hover:bg-brand-700"
      >
        Басты бетке оралу
      </Link>
    </div>
  );
}
