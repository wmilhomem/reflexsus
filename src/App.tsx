import { Header } from "@/src/components/layout/Header";
import { Footer } from "@/src/components/layout/Footer";
import { HeroSection } from "@/src/components/sections/HeroSection";
import { VideoSimSection } from "@/src/components/sections/VideoSimSection";
import { HowItWorksSection } from "@/src/components/sections/HowItWorksSection";
import { DemoSection } from "@/src/components/sections/DemoSection";
import { ProofSection } from "@/src/components/sections/ProofSection";
import { ComparisonSection } from "@/src/components/sections/ComparisonSection";
import { PricingSection } from "@/src/components/sections/PricingSection";
import { FaqSection } from "@/src/components/sections/FaqSection";
import { GuaranteeFormSection } from "@/src/components/sections/GuaranteeFormSection";

export default function App() {
  return (
    <div className="bg-reflexsus-canvas relative min-h-screen overflow-x-clip text-white/90">
      {/* Subtle 3% grain noise overlay */}
      <div
        aria-hidden="true"
        className="bg-grain-overlay pointer-events-none fixed inset-0 z-50"
      />

      {/* Skip link for keyboard navigation */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#25D366] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#04140B]"
      >
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal" className="relative z-10">
        <HeroSection />
        <VideoSimSection />
        <HowItWorksSection />
        <DemoSection />
        <ProofSection />
        <ComparisonSection />
        <PricingSection />
        <FaqSection />
        <GuaranteeFormSection />
      </main>

      <Footer />
    </div>
  );
}
