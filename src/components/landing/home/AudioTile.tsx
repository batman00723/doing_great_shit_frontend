"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { Tile } from "./Tile";

const BARS = Array.from({ length: 56 }, (_, i) =>
  Math.round(22 + 34 * Math.abs(Math.sin(i * 0.55)) + 40 * Math.abs(Math.sin(i * 0.21 + 1))),
);

const LINES = [
  { at: 15, label: "Summary", text: "Northwind is ready to move to annual billing." },
  { at: 40, label: "Decision", text: "Go ahead at the discounted price." },
  { at: 65, label: "Risk", text: "Their IT review has not started." },
  { at: 90, label: "Next step", text: "Send the revised quote by Friday." },
];

export function AudioTile() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotionSafe();
  const [value, setValue] = useState(0);
  const [touched, setTouched] = useState(false);
  const at = reduced && !touched ? 100 : value;

  useEffect(() => {
    if (!inView || reduced || touched || value >= 100) return;
    const id = setTimeout(() => setValue((v) => Math.min(100, v + 1)), 45);
    return () => clearTimeout(id);
  }, [inView, reduced, touched, value]);

  return (
    <Tile
      index={0}
      className="md:col-span-2 lg:col-span-3"
      title="Audio or transcript, one report"
      text="Upload a recording or paste the text. Drag across the call to see the report fill in."
    >
      <div ref={ref} className="grid items-center gap-8 font-anthropic-sans lg:grid-cols-2 lg:gap-14">
        <div className="relative rounded-2xl has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-clay-deep">
          <div aria-hidden className="flex h-[150px] items-center gap-[3px]">
            {BARS.map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-full transition-colors duration-200 ${(i / BARS.length) * 100 < at ? "bg-clay" : "bg-stone/70 dark:bg-white/15"}`}
              />
            ))}
          </div>
          <span
            aria-hidden
            style={{ left: `${at}%` }}
            className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 rounded-full bg-slate-dark dark:bg-white"
          >
            <span className="absolute left-1/2 top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-slate-dark dark:border-[#161615] dark:bg-white" />
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={at}
            aria-label="Position in the sample call"
            aria-valuetext={`${at}% of the call`}
            onChange={(e) => {
              setTouched(true);
              setValue(Number(e.target.value));
            }}
            className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
          />
        </div>
        <dl className="flex flex-col">
          {LINES.map((line) => {
            const on = at >= line.at;
            return (
              <div
                key={line.label}
                className="relative grid min-h-[56px] grid-cols-[88px_1fr] items-center gap-3 border-b border-stone/40 last:border-b-0 dark:border-white/10"
              >
                <dt className="text-[13px] text-slate-medium dark:text-white/60">{line.label}</dt>
                <dd className="relative text-[15px] leading-snug text-slate-dark dark:text-white">
                  <motion.span
                    className="block"
                    initial={false}
                    animate={{ opacity: on ? 1 : 0, x: on ? 0 : -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    {line.text}
                  </motion.span>
                  <motion.span
                    aria-hidden
                    className="absolute left-0 top-1/2 h-1.5 w-3/4 origin-left -translate-y-1/2 rounded-full bg-stone/50 dark:bg-white/10"
                    initial={false}
                    animate={{ opacity: on ? 0 : 1, scaleX: on ? 0.4 : 1 }}
                    transition={{ duration: 0.25 }}
                  />
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </Tile>
  );
}
