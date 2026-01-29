"use client";

import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import InsightSection from "@/components/InsightSection";
import ViralityEngineered from "@/components/ViralityEngineered";
import GrowthMachine from "@/components/GrowthMachine";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProblemSection />
      <InsightSection />
      <ViralityEngineered />
      <GrowthMachine />
      <CTASection />
    </main>
  );
}
