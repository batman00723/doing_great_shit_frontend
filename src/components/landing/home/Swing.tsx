"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, type PointerEvent, type ReactNode } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/** Something that hangs from a string: it swings in, and again when it is touched. */
export function Swing({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotionSafe();
  const target = useMotionValue(0);
  const rotate = useSpring(target, { stiffness: 38, damping: 2.6 });

  useEffect(() => {
    if (!reduced) rotate.jump(11);
  }, [reduced, rotate]);

  const push = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const box = e.currentTarget.getBoundingClientRect();
    rotate.jump(rotate.get());
    target.set(e.clientX < box.left + box.width / 2 ? -5 : 5);
    setTimeout(() => target.set(0), 160);
  };

  return (
    <motion.div onPointerEnter={push} style={{ rotate: reduced ? 0 : rotate, transformOrigin: "50% 0" }} className={className}>
      {children}
    </motion.div>
  );
}
