"use client";

import { animate, useMotionValue, useMotionValueEvent } from "motion/react";
import { useEffect, useState } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/** A number that counts up to its value. */
export function Count({ value }: { value: number }) {
  const reduced = useReducedMotionSafe();
  const count = useMotionValue(0);
  const [shown, setShown] = useState(0);
  useMotionValueEvent(count, "change", (v) => setShown(Math.round(v)));

  useEffect(() => {
    if (reduced) return;
    const controls = animate(count, value, { duration: 0.9, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [value, count, reduced]);

  return <span className="lining-nums tabular-nums">{reduced ? value : shown}</span>;
}
