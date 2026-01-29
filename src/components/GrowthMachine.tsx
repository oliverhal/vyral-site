"use client";

import VyralMark from "./VyralMark";
import ScrollReveal from "./ScrollReveal";
import { StaggerReveal, StaggerItem } from "./ScrollReveal";
import { motion } from "framer-motion";

interface CaseStudy {
  name: string;
  image: string;
  tag: string;
  stats: string[];
  gradient: string;
}

const caseStudies: CaseStudy[] = [
  {
    name: "WishRoll",
    image: "/images/wishroll.jpg",
    tag: "CPM: 0.80$",
    stats: [
      "7.9M views on TikTok + 190K signups in days",
      "Fastest growing company to 1m users after Open AI",
      "Gen-Z adoption through TikTok swarm",
      "Now part of app family w/ 5M+ downloads",
    ],
    gradient: "from-purple-500/20 to-blue-500/20",
  },
  {
    name: "Faircado",
    image: "/images/faircado.jpg",
    tag: "CPI reached 0.08$\nCPM at 0.65$",
    stats: [
      "80M+ views",
      "Europes fastest growing second-hand shopping aggregator",
      "20 TikTok accounts across 4 countries",
    ],
    gradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    name: "Natively",
    image: "/images/natively.jpg",
    tag: "5x their MRR\nin 4 weeks",
    stats: [
      "B2B/Pro-consumer Build Mobile Apps with just a prompt.",
      "Startup is now profitable...",
    ],
    gradient: "from-orange-500/20 to-red-500/20",
  },
  {
    name: "Pick'em",
    image: "/images/pickem.jpg",
    tag: "Cut CPM by 80%",
    stats: [
      "Turned flavored toothpicks into viral product w/ $2M+ revenue",
      "Built their lowest CPM campaign in history in 1 month.",
    ],
    gradient: "from-pink-500/20 to-rose-500/20",
  },
];

function PhoneMockup({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <motion.div
      className="flex flex-col items-center group"
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Phone frame */}
      <div
        className={`relative w-44 md:w-52 aspect-[9/18] rounded-[28px] overflow-hidden bg-gradient-to-br ${study.gradient} border-2 border-white/10 shadow-2xl`}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-black rounded-b-xl z-10" />

        {/* Content area with placeholder */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 pt-10">
          {/* Tag overlay */}
          <div className="absolute top-10 right-2 bg-white/90 backdrop-blur-sm rounded-md px-2 py-1">
            <span className="text-[9px] font-inter font-bold text-vyral-black whitespace-pre-line leading-tight">
              {study.tag}
            </span>
          </div>

          {/* Placeholder content mimicking a TikTok video */}
          <div className="w-full h-full bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-2">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="white"
                >
                  <polygon points="6,3 18,10 6,17" />
                </svg>
              </div>
              <p className="text-white/60 text-xs font-inter">
                {study.name} Campaign
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="absolute bottom-0 left-0 right-0 h-6 bg-black/40 backdrop-blur-sm" />
      </div>

      {/* Case study name */}
      <h4 className="mt-6 font-clash font-bold text-lg text-white text-center">
        {study.name}
      </h4>

      {/* Stats */}
      <ul className="mt-3 space-y-1.5 max-w-52">
        {study.stats.map((stat, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-[11px] md:text-xs font-inter text-white/70 leading-snug"
          >
            <span className="mt-1 w-1 h-1 rounded-full bg-white/50 flex-shrink-0" />
            {stat}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function GrowthMachine() {
  return (
    <section className="relative bg-vyral-black py-24 md:py-32 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div>
            <ScrollReveal>
              <VyralMark light />
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="mt-8">
              <h2 className="font-clash font-bold text-display text-white">
                A Growth
                <br />
                Machine
              </h2>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2} direction="right" className="md:text-right md:max-w-sm mt-4 md:mt-0">
            <p className="font-inter text-sm text-white/50 italic">
              just some of the companies we&apos;ve broken the internet for...
            </p>
            <p className="mt-3 font-inter text-sm text-white/50">
              oh yeah, we can localise virality by posting in specific languages.
            </p>
          </ScrollReveal>
        </div>

        {/* Phone mockups grid */}
        <StaggerReveal
          className="mt-16 md:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10"
          staggerDelay={0.15}
          parentDelay={0.3}
        >
          {caseStudies.map((study, index) => (
            <StaggerItem key={study.name}>
              <PhoneMockup study={study} index={index} />
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
