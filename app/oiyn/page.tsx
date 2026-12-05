import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Game from "@/components/Game";

export const metadata: Metadata = {
  title: "Алаяқты тап — Сақ",
  description: "8 хабарлама. Қайсысы алаяқ, қайсысы қалыпты — таба аласыз ба?",
};

export default function GamePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:py-8">
        <div className="mb-5 text-center">
          <h1 className="text-3xl font-extrabold text-brand-900 sm:text-4xl">
            🕵️ Алаяқты тап
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-lg text-brand-700">
            8 хабарлама көрсетіледi. Әрқайсысы алаяқ па, әлде қалыпты ма — соны
            табыңыз. Соңында ұпайыңыз бен әр жауаптың түсіндірмесін көресіз.
          </p>
        </div>
        <Game />
      </main>
      <SiteFooter />
    </div>
  );
}
