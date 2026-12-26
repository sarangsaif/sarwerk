"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const top = "polygon(-20% -20%, 120% -20%, 120% 44%, 58% 44%, 42% 58%, -20% 58%)";
const bottom = "polygon(120% 120%, -20% 120%, -20% 58%, 42% 58%, 58% 44%, 120% 44%)";

/** The name, cut along the joint. It closes when the page reaches its end. */
export function Cut() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 92%"] });
  const a = useTransform(scrollYProgress, [0, 1], [still ? "0%" : "-9%", "0%"]);
  const b = useTransform(scrollYProgress, [0, 1], [still ? "0%" : "9%", "0%"]);
  return (
    <div ref={ref} aria-hidden dir="ltr" className="wordmark relative text-[13.8vw] md:text-[14.6vw] text-field">
      <motion.span className="block" style={{ clipPath: top, x: a }}>SARWERK</motion.span>
      <motion.span className="absolute inset-0 block" style={{ clipPath: bottom, x: b }}>SARWERK</motion.span>
    </div>
  );
}
