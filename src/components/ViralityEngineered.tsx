"use client";

import VyralMark from "./VyralMark";
import ScrollReveal from "./ScrollReveal";
import { StaggerReveal, StaggerItem } from "./ScrollReveal";
import ImpactChart from "./ImpactChart";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const clientLogos = [
  { name: "faircado", style: "italic" },
  { name: "pick'em", style: "normal" },
  { name: "OC SOCIAL NETWORK", style: "normal", highlight: true },
  { name: "Natively.dev", style: "normal" },
  { name: "BON", style: "normal", bold: true },
];

const processSteps = [
  "We launch new, specialised accounts for each creator, optimised to post 2\u20133\u00D7 daily about your product directly to your niche.",
  "We A/B/C test hooks & angles targeting Gen Z.",
  "Creating 100s of new content pieces per day.",
  "1\u20132% of videos go viral (>100K views), driving ROI that pays for the entire system.",
  "Then we double down on what hits and roll it out across all the creators.",
];

export default function ViralityEngineered() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative bg-vyral-gray py-24 md:py-32 px-6 md:px-12 lg:px-20"
    >
      <div className="section-divider absolute top-0 left-0" />

      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <VyralMark />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left column - Content */}
          <div>
            <ScrollReveal delay={0.1}>
              <h2 className="font-clash font-bold text-display">
                Virality
                <br />
                Engineered
              </h2>
            </ScrollReveal>

            <StaggerReveal className="mt-10 space-y-5" parentDelay={0.2}>
              {processSteps.map((step, i) => (
                <StaggerItem key={i}>
                  <p className="font-inter text-sm md:text-base text-vyral-black/70 leading-relaxed">
                    {step}
                  </p>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>

          {/* Right column - Logos + Chart */}
          <div>
            <ScrollReveal delay={0.2} direction="right">
              <p className="font-clash font-semibold text-lg md:text-xl mb-6">
                We have helped blow up the internet&apos;s most viral companies:
              </p>
            </ScrollReveal>

            {/* Client logos */}
            <ScrollReveal delay={0.3} direction="right">
              <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-10">
                {clientLogos.map((logo) => (
                  <motion.div
                    key={logo.name}
                    className={`px-3 py-2 rounded-lg transition-colors hover:bg-vyral-black/5 cursor-default ${
                      logo.highlight
                        ? "border border-vyral-black/10 bg-white"
                        : ""
                    }`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <span
                      className={`font-inter text-sm md:text-base ${
                        logo.bold ? "font-bold" : "font-semibold"
                      } ${logo.style === "italic" ? "italic" : ""} text-vyral-black`}
                    >
                      {logo.name === "faircado" && "🌿 "}
                      {logo.name === "BON" && "★ "}
                      {logo.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>

            {/* Impact Chart */}
            <ScrollReveal delay={0.4} direction="right">
              <ImpactChart />
            </ScrollReveal>
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="mt-20 md:mt-28 text-center">
          <ScrollReveal delay={0.2}>
            <h3 className="font-clash font-bold text-[clamp(2rem,5vw,4rem)] leading-[1.1] italic">
              the best part?
            </h3>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <p className="mt-4 font-inter text-lg md:text-xl text-vyral-black/70 max-w-2xl mx-auto">
              its the most lucrative and cost-efficient acquisition channel
              you&apos;ll ever see
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
