import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { ProblemSolutionSection } from "@/components/sections/ProblemSolutionSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <HeroSection />
      <HowItWorksSection />
      <BenefitsSection />
      <ProblemSolutionSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
