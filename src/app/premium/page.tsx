import FrequentQuestions from "@/components/premium/FrequentQuestions";
import PlanComparison from "@/components/premium/PlanComparison";
import PremiumHero from "@/components/premium/PremiumHero";
import Features from "@/components/premium/Features";
import FinalCTA from "@/components/premium/FinalCTA";
import Plans from "@/components/premium/Plans";

const Premium = () => {
  return (
    <div className="min-h-screen bg-[#09090d] px-5 py-6 text-white md:px-8">
      <PremiumHero />
      <Plans />
      <Features />
      <PlanComparison />
      <FrequentQuestions />
      <FinalCTA />
    </div>
  );
};

export default Premium;
