"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-vyral-gray overflow-hidden px-6">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main logo */}
      <motion.div
        className="relative z-10 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
      >
        {/* VYRAL 3D Text */}
        <div className="relative inline-block">
          <motion.h1
            className="font-clash font-bold text-[clamp(4rem,12vw,10rem)] leading-[0.85] tracking-tight text-vyral-black"
            style={{
              textShadow: `
                2px 2px 0 #333,
                4px 4px 0 #444,
                6px 6px 0 #555,
                8px 8px 0 #666,
                10px 10px 20px rgba(0,0,0,0.15)
              `,
            }}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            VYRAL
          </motion.h1>

          {/* Cross-hatch overlay on the text */}
          <motion.div
            className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-30"
            style={{
              background: `
                repeating-linear-gradient(
                  45deg,
                  transparent,
                  transparent 3px,
                  rgba(255,255,255,0.3) 3px,
                  rgba(255,255,255,0.3) 5px
                ),
                repeating-linear-gradient(
                  -45deg,
                  transparent,
                  transparent 3px,
                  rgba(255,255,255,0.2) 3px,
                  rgba(255,255,255,0.2) 5px
                )
              `,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ duration: 1, delay: 0.8 }}
          />

          {/* "labs" text with blue accent */}
          <motion.span
            className="absolute -right-4 sm:-right-8 top-0 sm:top-2"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <span className="relative inline-block">
              {/* Blue paint stroke background */}
              <span
                className="absolute -inset-x-3 -inset-y-1 bg-vyral-blue rounded-sm"
                style={{
                  transform: "skewX(-5deg) rotate(-2deg)",
                  opacity: 0.85,
                }}
              />
              <span className="relative font-clash font-semibold text-[clamp(1.2rem,3vw,2.5rem)] text-white">
                labs
              </span>
            </span>
          </motion.span>
        </div>

        {/* Tagline */}
        <motion.p
          className="mt-8 font-inter text-[clamp(1rem,2vw,1.35rem)] text-vyral-black/70 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          we engineer virality that drives installs at scale
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs font-inter text-vyral-black/40 tracking-widest uppercase">
            Scroll
          </span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            className="text-vyral-black/40"
          >
            <path
              d="M10 3L10 17M10 17L16 11M10 17L4 11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
