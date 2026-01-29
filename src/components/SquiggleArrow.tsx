"use client";

import { motion } from "framer-motion";

export default function SquiggleArrow({
  className = "",
  color = "#0a0a0a",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      width="60"
      height="30"
      viewBox="0 0 60 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <motion.path
        d="M2 18C8 10 14 22 20 14C26 6 32 22 38 14C44 6 48 16 52 12L56 8"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: "easeInOut" }}
      />
      <motion.path
        d="M50 6L56 8L52 14"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.5, ease: "easeOut" }}
      />
    </svg>
  );
}
