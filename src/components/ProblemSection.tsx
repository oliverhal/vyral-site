"use client";

import VyralMark from "./VyralMark";
import ScrollReveal from "./ScrollReveal";
import { StaggerReveal, StaggerItem } from "./ScrollReveal";
import SquiggleArrow from "./SquiggleArrow";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function ProblemSection() {
  const arrowRef = useRef(null);
  const arrowInView = useInView(arrowRef, { once: true, margin: "-100px" });

  return (
    <section className="relative bg-vyral-gray py-24 md:py-32 px-6 md:px-12 lg:px-20">
      <div className="section-divider absolute top-0 left-0" />

      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <VyralMark />
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-12 md:mt-16">
          <h2 className="font-clash font-bold text-display max-w-4xl">
            Great Products
            <br />
            Die Without
            <br />
            Distribution
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="mt-8">
          <p className="font-clash font-semibold text-subheading text-vyral-black/80 max-w-2xl">
            Even the best ideas won&apos;t win if no one sees them.
          </p>
        </ScrollReveal>

        <StaggerReveal className="mt-8 space-y-3 max-w-2xl" parentDelay={0.3}>
          <StaggerItem>
            <div className="flex items-start gap-3">
              <span className="mt-2 w-2 h-2 rounded-full bg-vyral-black flex-shrink-0" />
              <p className="font-inter text-base md:text-lg text-vyral-black/75">
                Attention now lives on TikTok, Reels, and Shorts
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="flex items-start gap-3">
              <span className="mt-2 w-2 h-2 rounded-full bg-vyral-black flex-shrink-0" />
              <p className="font-inter text-base md:text-lg text-vyral-black/75">
                Without a system, most content gets lost before it has a chance
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="flex items-start gap-3">
              <span className="mt-2 w-2 h-2 rounded-full bg-vyral-black flex-shrink-0" />
              <p className="font-inter text-base md:text-lg text-vyral-black/75">
                Meanwhile, paid ads are getting more expensive and less effective
              </p>
            </div>
          </StaggerItem>
        </StaggerReveal>

        {/* Virality Isn't Luck tagline */}
        <div ref={arrowRef} className="mt-20 md:mt-28 flex items-center justify-center md:justify-end gap-4">
          <ScrollReveal delay={0.5} direction="right">
            <h3 className="font-clash font-bold text-heading text-center md:text-right">
              Virality Isn&apos;t Luck. It&apos;s Math.
            </h3>
          </ScrollReveal>
          {arrowInView && (
            <SquiggleArrow className="hidden md:block flex-shrink-0" />
          )}
        </div>
      </div>
    </section>
  );
}
