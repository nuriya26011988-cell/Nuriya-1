"use client";

export default function LoadingState() {
  return (
    <div className="space-y-5" aria-live="polite" aria-busy="true">
      <div className="flex items-center gap-3 rounded-2xl border-2 border-brand-100 bg-white p-5">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
        <p className="text-lg font-semibold text-brand-800">
          Талдап жатырмын…
        </p>
      </div>
      <div className="shimmer h-24 rounded-2xl" />
      <div className="shimmer h-32 rounded-2xl" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="shimmer h-28 rounded-2xl" />
        <div className="shimmer h-28 rounded-2xl" />
      </div>
      <span className="sr-only">Хабарлама талдануда, күте тұрыңыз</span>
    </div>
  );
}
