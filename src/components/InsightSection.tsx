"use client";

import VyralMark from "./VyralMark";
import ScrollReveal from "./ScrollReveal";
import { StaggerReveal, StaggerItem } from "./ScrollReveal";
import SquiggleArrow from "./SquiggleArrow";
import { useRef } from "react";
import { useInView } from "framer-motion";

export default function InsightSection() {
  const arrowRef = useRef(null);
  const arrowInView = useInView(arrowRef, { once: true, margin: "-100px" });

  return (
    <section className="relative bg-vyral-gray py-24 md:py-32 px-6 md:px-12 lg:px-20">
      <div className="section-divider absolute top-0 left-0" />

      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <VyralMark />
        </ScrollReveal>

        {/* Two-column layout */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Left column - Our Insight */}
          <div>
            <ScrollReveal delay={0.1}>
              <div ref={arrowRef} className="flex items-center gap-4 flex-wrap">
                <h2 className="font-clash font-bold text-display">
                  Our insight
                </h2>
                {arrowInView && (
                  <SquiggleArrow className="flex-shrink-0" />
                )}
              </div>
            </ScrollReveal>

            <StaggerReveal className="mt-8 space-y-3" parentDelay={0.2}>
              <StaggerItem>
                <div className="flex items-start gap-3">
                  <span className="mt-2 w-2 h-2 rounded-full bg-vyral-black flex-shrink-0" />
                  <p className="font-inter text-base md:text-lg text-vyral-black/75">
                    Any post can reach millions
                  </p>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="flex items-start gap-3">
                  <span className="mt-2 w-2 h-2 rounded-full bg-vyral-black flex-shrink-0" />
                  <p className="font-inter text-base md:text-lg text-vyral-black/75">
                    Every video is a new lottery ticket
                  </p>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="flex items-start gap-3">
                  <span className="mt-2 w-2 h-2 rounded-full bg-vyral-black flex-shrink-0" />
                  <p className="font-inter text-base md:text-lg text-vyral-black/75">
                    That means{" "}
                    <span className="underline decoration-2 underline-offset-4 font-medium">
                      anyone
                    </span>{" "}
                    can go viral
                  </p>
                </div>
              </StaggerItem>
            </StaggerReveal>
          </div>

          {/* Right column - Short-form insight */}
          <div className="flex items-center">
            <ScrollReveal delay={0.3} direction="right">
              <h3 className="font-clash font-bold text-heading">
                Short-form doesn&apos;t require followers.
                <br />
                <span className="text-vyral-black/60">Just watch-time.</span>
              </h3>
            </ScrollReveal>
          </div>
        </div>

        {/* Bottom tagline with blue highlight */}
        <ScrollReveal delay={0.4} className="mt-20 md:mt-28 text-center">
          <h3 className="font-clash font-bold text-heading inline-block">
            We build a system to make that happen daily
            <span className="relative inline-block ml-1">
              <span className="relative z-10">...</span>
            </span>
          </h3>
          <div className="mt-2 h-3 w-full max-w-2xl mx-auto bg-vyral-blue/15 rounded-full" />
        </ScrollReveal>
      </div>
    </section>
  );
}
