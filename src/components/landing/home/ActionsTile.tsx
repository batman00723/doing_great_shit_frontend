"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Tile } from "./Tile";

const ITEMS = [
  { task: "Send revised quote", due: "Friday" },
  { task: "Share security document", due: "Monday" },
  { task: "Book a call with IT", due: "Next week" },
];

export function ActionsTile() {
  const [ticked, setTicked] = useState<number[]>([]);
  const toggle = (i: number) =>
    setTicked((t) => (t.includes(i) ? t.filter((n) => n !== i) : [...t, i]));

  return (
    <Tile
      index={1}
      tone="clay"
      title="Action items"
      text="Every promise made on the call, with who owns it and when it is due."
    >
      <div className="font-anthropic-sans">
        <p className="mb-4 text-[14px] leading-relaxed text-slate-medium dark:text-white/65">
          &ldquo;I&rsquo;ll send the{" "}
          <motion.span
            initial={{ backgroundSize: "0% 100%" }}
            whileInView={{ backgroundSize: "100% 100%" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gradient-to-r from-clay/35 to-clay/35 bg-no-repeat text-slate-dark dark:text-white"
          >
            revised quote by Friday
          </motion.span>
          , and the security document on Monday.&rdquo;
        </p>
        <ul className="flex flex-col gap-2">
          {ITEMS.map((item, i) => {
            const on = ticked.includes(i);
            return (
              <motion.li
                key={item.task}
                initial={{ opacity: 0, y: -18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.6 + i * 0.14 }}
              >
                <motion.button
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  onClick={() => toggle(i)}
                  whileTap={{ scale: 0.96 }}
                  className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-xl bg-white/80 px-3.5 text-left text-[14px] text-slate-dark transition-colors hover:bg-white dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                >
                  <span
                    className={`flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors ${on ? "border-clay-deep bg-clay-deep" : "border-cloud-dark"}`}
                  >
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden>
                      <motion.path
                        d="M3 8.5 6.5 12 13 4.5"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={false}
                        animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    </svg>
                  </span>
                  <span className="relative">
                    <span className={`transition-opacity ${on ? "opacity-60" : ""}`}>{item.task}</span>
                    <motion.span
                      aria-hidden
                      className="absolute left-0 top-1/2 h-px w-full origin-left bg-current"
                      initial={false}
                      animate={{ scaleX: on ? 1 : 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  </span>
                  <span className="ml-auto shrink-0 text-[13px] text-slate-medium dark:text-white/60">{item.due}</span>
                </motion.button>
              </motion.li>
            );
          })}
        </ul>
        <p className="mt-3 text-[13px] text-slate-medium dark:text-white/65" aria-live="polite">
          {ticked.length === ITEMS.length ? "All done" : `${ticked.length} of ${ITEMS.length} done`}
        </p>
      </div>
    </Tile>
  );
}
