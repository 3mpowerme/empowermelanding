import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import FeatureSection from "@/components/sections/FeatureSection";
import CardsSection from "@/components/sections/CardsSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="bg-white min-h-screen flex flex-col">
      <Header />
      <div className="pt-15 sm:pt-10 w-full">
        <Hero />
        <CardsSection />
        <FeatureSection
          reverse
          img="/images/features/representation-ux.jpg"
          title="Configura tu negocio"
          description="Solicite todas las licencias y permisos que necesita para operar legalmente y asegurarse de que su negocio esté preparado para el éxito."
        />
        <FeatureSection
          img="/images/features/ia-flower.jpg"
          title="Ecosistema Inteligente"
          description="Desde el registro legal hasta la gestión financiera, nuestra IA simplifica todo el proceso. Olvídate del papeleo y concéntrate en lo que realmente importa: hacer crecer tu negocio."
        />
        <FeatureSection
          reverse
          img="/images/features/predictive-ia.png"
          title="IA Predigtiva"
          description="Nuestra inteligencia artificial analiza patrones de mercado y predice tendencias para que tomes decisiones más inteligentes. Es como tener un asesor de negocios disponible 24/7, impulsado por algoritmos avanzados."
        />
        <FeatureSection
          className="bg-gradient-to-b from-[#FFFFFF] to-[#FDECDA]"
          img="/images/features/community.jpeg"
          title="Comunidad Amplificada"
          description="Conectamos emprendedores con mentores y socios potenciales usando algoritmos de IA para matches perfectos. Nuestra plataforma aprende de cada interacción para recomendarte conexiones cada vez más valiosas."
        />
        <Footer />
      </div>
    </main>
  );
}
