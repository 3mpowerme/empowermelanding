import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";

export default function IAPredictivaPage() {
  return (
    <main className="bg-white min-h-screen flex flex-col">
      <Header />
      <section className="pt-32 pb-16 px-6 sm:px-10 md:px-16 max-w-5xl mx-auto w-full flex-1">
        <h1 className="text-3xl sm:text-4xl font-bold text-black mb-6">
          IA predictiva
        </h1>
        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
          La IA predictiva es una tecnología que analiza datos históricos y
          patrones de comportamiento para estimar escenarios futuros. En un
          contexto de negocio, permite anticipar tendencias de mercado,
          identificar riesgos y oportunidades, y apoyar la toma de decisiones
          con mayor precisión.
        </p>
      </section>
      <Footer />
    </main>
  );
}
