"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { MOTION } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function Reveal({
  children,
  className,
  delay = 0,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        prefersReducedMotion ? false : { opacity: 0, y: MOTION.distance }
      }
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={MOTION.viewport}
      transition={{
        duration: MOTION.duration,
        ease: MOTION.ease,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
