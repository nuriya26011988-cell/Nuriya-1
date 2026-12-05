"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <span className="text-5xl" aria-hidden="true">
        😕
      </span>
      <h1 className="text-2xl font-extrabold text-brand-900">
        Бірдеңе дұрыс болмады
      </h1>
      <p className="max-w-md text-brand-700">
        Техникалық ақау болды. Бұл сіздің хабарламаңызға еш қатысы жоқ.
        Қайталап көріңізші.
      </p>
      <button
        onClick={reset}
        className="rounded-xl bg-brand-600 px-6 py-3 text-lg font-bold text-white hover:bg-brand-700"
      >
        Қайта жүктеу
      </button>
    </div>
  );
}
