// Once-only entrance: opacity + 12 px rise, 360 ms strong ease-out. Instant under reduced motion.
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EASE_OUT, useReducedMotionPref } from "../lib/motion";

type RevealProps = {
  children: ReactNode;
  /** Seconds. Keep stagger steps small (≈ 0.05–0.08). */
  delay?: number;
  className?: string;
  as?: "div" | "li";
};

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: RevealProps) {
  const reduced = useReducedMotionPref();
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.36, ease: EASE_OUT, delay }}
    >
      {children}
    </Tag>
  );
}
