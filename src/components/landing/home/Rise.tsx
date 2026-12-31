"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Comes up into place once, when it is first seen. */
export function Rise({ children, delay = 0, tilt = 0, className = "" }: { children: ReactNode; delay?: number; tilt?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: tilt * 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ type: "spring", stiffness: 170, damping: 22, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
