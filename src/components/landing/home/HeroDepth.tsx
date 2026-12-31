"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

type Card = { className: string; depth: number };

/** Out of focus behind the file: small, pale and slow. */
const FAR: Card[] = [
  { className: "right-[27%] top-[13%] h-44 w-40 bg-[#e6b79f] opacity-50 blur-[7px] dark:bg-[#4a2f25]", depth: 0.25 },
  { className: "right-[15%] top-[7%] h-52 w-48 bg-white opacity-75 blur-[5px] dark:bg-[#2c2b29]", depth: 0.4 },
  { className: "right-[2%] top-[11%] h-60 w-56 bg-manilla opacity-95 blur-[3px] dark:bg-[#4b4232]", depth: 0.6 },
];

/** Close to the eye, in front of the file: large, dark and fast. */
const NEAR: Card[] = [
  { className: "-left-28 bottom-[-130px] h-[300px] w-[340px] bg-clay blur-[11px] max-sm:hidden", depth: -2.1 },
  { className: "-right-44 bottom-[-150px] h-[330px] w-[380px] bg-[#b98a63] blur-[14px] max-sm:-right-64 dark:bg-[#5a4030]", depth: -2.8 },
];

function Floating({ card, x, y, scroll }: { card: Card; x: MotionValue<number>; y: MotionValue<number>; scroll: MotionValue<number> }) {
  const left = useTransform(x, (v) => v * card.depth * 34);
  // Near cards leave the screen faster than the page, far ones slower.
  const top = useTransform(() => y.get() * card.depth * 22 + scroll.get() * card.depth * 0.42);
  return (
    <motion.span style={{ x: left, y: top, skewY: 14 }} className={`absolute rounded-2xl shadow-[0_-6px_30px_rgba(60,30,10,0.3)] ${card.className}`} />
  );
}

/** One of the two layers that give the hero its depth. They follow the pointer and the scroll. */
export function HeroDepth({ layer }: { layer: "far" | "near" }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 60, damping: 18 });
  const y = useSpring(py, { stiffness: 60, damping: 18 });
  const { scrollY } = useScroll();
  const scroll = useTransform(scrollY, (v) => (reduced ? 0 : v));

  useEffect(() => {
    const host = root.current?.closest("section");
    if (!host || reduced) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px.set((e.clientX / window.innerWidth - 0.5) * 2);
      py.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    const rest = () => {
      px.set(0);
      py.set(0);
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", rest);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", rest);
      rest();
    };
  }, [reduced, px, py]);

  const far = layer === "far";
  return (
    <motion.div
      ref={root}
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, delay: far ? 0.3 : 0.7 }}
      className={`pointer-events-none absolute inset-0 ${far ? "max-lg:hidden" : "z-30"}`}
    >
      {(far ? FAR : NEAR).map((card) => (
        <Floating key={card.className} card={card} x={x} y={y} scroll={scroll} />
      ))}
    </motion.div>
  );
}
