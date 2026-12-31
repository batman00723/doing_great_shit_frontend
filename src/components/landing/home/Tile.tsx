"use client";

import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const tones = {
  plain: "bg-white dark:bg-[#161615] border-stone/40 dark:border-white/10",
  clay: "bg-[#f6e3d8] dark:bg-[#2a1c16] border-clay/20 dark:border-clay/20",
  oat: "bg-oat-warm dark:bg-[#211e19] border-stone/40 dark:border-white/10",
  ink: "bg-slate-dark dark:bg-[#1e1e1c] border-slate-dark dark:border-white/10",
};

export function Tile({
  title,
  text,
  tone = "plain",
  className = "",
  index,
  children,
}: {
  title: string;
  text: string;
  tone?: keyof typeof tones;
  className?: string;
  index: number;
  children: ReactNode;
}) {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const glow = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, rgba(217,119,87,0.16), transparent 70%)`;
  const onInk = tone === "ink";

  const track = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - box.left);
    y.set(e.clientY - box.top);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 220, damping: 28, delay: (index % 3) * 0.06 }}
      className={`min-w-0 ${className}`}
    >
      <motion.article
        onPointerMove={track}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 sm:p-7 ${tones[tone]}`}
      >
        <motion.div
          aria-hidden
          style={{ background: glow }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div className="relative flex min-h-[250px] flex-1 flex-col justify-center">{children}</div>
        <div className="relative mt-7">
          <h3
            className={`font-anthropic-serif text-[26px] leading-tight ${onInk ? "text-white" : "text-slate-dark dark:text-white"}`}
          >
            {title}
          </h3>
          <p
            className={`mt-2 max-w-[46ch] font-anthropic-sans text-[15px] leading-[1.55] ${onInk ? "text-white/70" : "text-slate-medium dark:text-white/65"}`}
          >
            {text}
          </p>
        </div>
      </motion.article>
    </motion.div>
  );
}
