"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useMemo } from "react";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Mar",
  "Apr",
  "Jun",
  "Jun",
  "Augs",
  "Nov",
  "Dec",
];
const days = ["M", "W", "F", "F"];

function generateChartData(): number[][] {
  const data: number[][] = [];
  // Seed-based pseudo-random for consistent rendering
  let seed = 42;
  const seededRandom = () => {
    seed = (seed * 16807 + 0) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let week = 0; week < 52; week++) {
    const weekData: number[] = [];
    for (let day = 0; day < 5; day++) {
      // More activity in later months (growth over time)
      const weekFactor = week / 52;
      const baseActivity = 0.3 + weekFactor * 0.5;
      const random = seededRandom();
      const value =
        random < 0.1
          ? 0
          : random < baseActivity * 0.4
            ? 1
            : random < baseActivity * 0.7
              ? 2
              : random < baseActivity * 0.9
                ? 3
                : 4;
      weekData.push(value);
    }
    data.push(weekData);
  }
  return data;
}

const colorMap: Record<number, string> = {
  0: "#ebedf0",
  1: "#c6e48b",
  2: "#7bc96f",
  3: "#239a3b",
  4: "#196127",
};

export default function ImpactChart() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const chartData = useMemo(() => generateChartData(), []);

  return (
    <div ref={ref} className="bg-white rounded-xl p-4 md:p-6 shadow-sm border border-black/5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-inter font-semibold text-sm text-vyral-black/80 uppercase tracking-wider">
          Our Impact
        </h4>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="text-vyral-black/30"
        >
          <path
            d="M8 1V8.5M8 8.5V11M8 8.5H12M8 8.5H4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect
            x="1"
            y="1"
            width="14"
            height="14"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Month labels */}
      <div className="flex ml-8 mb-1">
        {months.map((month, i) => (
          <span
            key={i}
            className="text-[10px] font-inter text-vyral-black/40"
            style={{ width: `${100 / months.length}%` }}
          >
            {month}
          </span>
        ))}
      </div>

      {/* Chart grid */}
      <div className="flex gap-0">
        {/* Day labels */}
        <div className="flex flex-col justify-around pr-2 w-8">
          {days.map((day, i) => (
            <span
              key={i}
              className="text-[10px] font-inter text-vyral-black/40"
            >
              {day}
            </span>
          ))}
        </div>

        {/* Grid cells */}
        <div className="flex gap-[2px] flex-1 overflow-hidden">
          {chartData.map((week, weekIdx) => (
            <div key={weekIdx} className="flex flex-col gap-[2px]">
              {week.map((value, dayIdx) => (
                <motion.div
                  key={`${weekIdx}-${dayIdx}`}
                  className="impact-cell rounded-[2px]"
                  style={{
                    width: "calc((100% - 2px * 4) / 5)",
                    minWidth: "8px",
                    aspectRatio: "1",
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={
                    isInView
                      ? { opacity: 1, scale: 1, backgroundColor: colorMap[value] }
                      : { opacity: 0, scale: 0 }
                  }
                  transition={{
                    duration: 0.2,
                    delay: isInView ? (weekIdx * 5 + dayIdx) * 0.003 : 0,
                    ease: "easeOut",
                  }}
                  title={`Week ${weekIdx + 1}, Day ${dayIdx + 1}: ${value} videos`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4">
        <p className="text-xs font-inter text-vyral-black/50">
          Over 10,000 videos created in the last 12 months
        </p>
        <div className="flex items-center gap-1">
          <span className="text-[10px] font-inter text-vyral-black/40">
            Less
          </span>
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className="w-2.5 h-2.5 rounded-[2px]"
              style={{ backgroundColor: colorMap[level] }}
            />
          ))}
          <span className="text-[10px] font-inter text-vyral-black/40">
            More
          </span>
        </div>
      </div>
    </div>
  );
}
