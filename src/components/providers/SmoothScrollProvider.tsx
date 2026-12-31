"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotionSafe();
  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.5, smoothWheel: !reduced, anchors: true }}>
      {children}
    </ReactLenis>
  );
}
