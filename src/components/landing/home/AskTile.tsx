"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { Tile } from "./Tile";

const QA = [
  {
    chip: "Pricing",
    q: "What did Northwind say about pricing?",
    a: ["They want annual billing with a 10% discount.", "Meera said the budget closes at the end of March."],
  },
  {
    chip: "Promises",
    q: "What did I promise Northwind last week?",
    a: ["A revised quote by Friday.", "A security document for their IT team."],
  },
  {
    chip: "Risks",
    q: "What could stop this deal?",
    a: ["Their IT review has not started yet.", "A second vendor is quoting for the same work."],
  },
];

export function AskTile() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotionSafe();
  const [picked, setPicked] = useState(0);
  const [typed, setTyped] = useState(0);
  const [touched, setTouched] = useState(false);

  const { q, a } = QA[picked];
  const count = reduced ? q.length : typed;
  const done = count >= q.length;

  useEffect(() => {
    if (!inView || done) return;
    const id = setTimeout(() => setTyped((n) => n + 1), 28);
    return () => clearTimeout(id);
  }, [inView, done, typed]);

  const pick = (i: number) => {
    setTouched(true);
    setPicked(i);
    setTyped(0);
  };

  return (
    <Tile
      index={0}
      className="md:col-span-2"
      title="Ask your meetings"
      text="Ask in plain words. Smriti searches your past calls and answers from what was said."
    >
      <div ref={ref} className="mx-auto flex w-full max-w-[600px] flex-col gap-4 font-anthropic-sans">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Sample questions">
          {QA.map((item, i) => (
            <motion.button
              key={item.chip}
              type="button"
              aria-pressed={picked === i}
              onClick={() => pick(i)}
              whileTap={{ scale: 0.96 }}
              className={`relative min-h-10 cursor-pointer rounded-full px-4 text-[14px] font-medium transition-colors ${
                picked === i
                  ? "text-white dark:text-slate-dark"
                  : "text-slate-medium hover:bg-ivory-medium dark:text-white/70 dark:hover:bg-white/10"
              }`}
            >
              {picked === i && (
                <motion.span
                  layoutId="ask-chip"
                  className="absolute inset-0 rounded-full bg-slate-dark dark:bg-white"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{item.chip}</span>
            </motion.button>
          ))}
        </div>

        <div className="flex min-h-[48px] justify-end">
          <p className="rounded-2xl rounded-br-md bg-ivory-medium px-4 py-3 text-[15px] leading-snug text-slate-dark dark:bg-white/10 dark:text-white">
            <span className="sr-only">{q}</span>
            <span aria-hidden>
              {q.slice(0, count)}
              {!done && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[3px] bg-clay" />}
            </span>
          </p>
        </div>

        <div className="min-h-[136px] sm:min-h-[104px]" aria-live={touched ? "polite" : "off"}>
          <AnimatePresence mode="wait">
            {done && (
              <motion.ul
                key={picked}
                initial="hidden"
                animate="shown"
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                variants={{ shown: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
                className="flex flex-col gap-2"
              >
                {a.map((line) => (
                  <motion.li
                    key={line}
                    variants={{ hidden: { opacity: 0, y: 10 }, shown: { opacity: 1, y: 0 } }}
                    className="w-fit max-w-[92%] rounded-2xl rounded-bl-md border border-stone/50 px-4 py-2.5 text-[15px] leading-snug text-slate-dark dark:border-white/15 dark:text-white"
                  >
                    {line}
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Tile>
  );
}
