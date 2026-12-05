import CheckForm from "@/components/CheckForm";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:py-8">
        {/* Кіріспе */}
        <section className="mb-6 text-center">
          <h1 className="text-balance text-3xl font-extrabold leading-tight text-brand-900 sm:text-4xl">
            Күдікті хабарламаны тексеріңіз
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-balance text-lg text-brand-700">
            SMS, WhatsApp хабарламасын немесе сілтемені қойыңыз — бірнеше
            секундта оның қаншалық қауіпті екенін, НЕГЕ және ДӘЛ ҚАЗІР не істеу
            керегін қазақша түсіндіреміз.
          </p>
        </section>

        <CheckForm />
      </main>

      <SiteFooter />
    </div>
  );
}
