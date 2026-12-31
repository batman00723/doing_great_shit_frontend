"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useLoop } from "./useLoop";

const LINES = [
  { who: "Meera", before: "The team liked the demo. Can you do ", key: "annual billing", after: "?" },
  { who: "You", before: "Yes. I'll send a ", key: "revised quote by Friday", after: "." },
  { who: "Meera", before: "Good. IT will also need your ", key: "security document", after: "." },
  { who: "You", before: "You'll have it on Monday.", key: "", after: "" },
  { who: "Meera", before: "Perfect. Then we can sign this month.", key: "", after: "" },
];

const ITEMS = [
  { task: "Switch the quote to annual billing", owner: "You" },
  { task: "Send the revised quote", owner: "You, Friday" },
  { task: "Share the security document", owner: "You, Monday" },
];

/** Steps 0-4 show the lines, 5-7 pull out the items, the rest is a pause. */
export function ProductWindow() {
  const { ref, step } = useLoop(12, 950);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="A sample sales call turning into three action items"
      className="w-full overflow-hidden rounded-3xl border border-stone/50 bg-white text-left font-anthropic-sans shadow-[0_30px_80px_-20px_rgba(120,70,40,0.28)] dark:border-white/10 dark:bg-[#161615] dark:shadow-none"
    >
      <div className="flex items-center justify-between border-b border-stone/40 px-5 py-3.5 text-[14px] dark:border-white/10">
        <span className="font-medium text-slate-dark dark:text-white">Northwind, pricing call</span>
        <span className="text-slate-medium dark:text-white/60">Sample</span>
      </div>
      <div className="grid md:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-3.5 md:gap-5 p-5 sm:p-7">
          {LINES.map((line, i) => (
            <motion.div
              key={i}
              initial={false}
              animate={{ opacity: step >= i ? 1 : 0, y: step >= i ? 0 : 10 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="grid grid-cols-[52px_1fr] gap-3 text-[15px] leading-relaxed"
            >
              <span className="text-slate-medium dark:text-white/60">{line.who}</span>
              <span className="text-slate-dark dark:text-white">
                {line.before}
                {line.key && (
                  <motion.span
                    initial={false}
                    animate={{ backgroundSize: step >= i + 5 ? "100% 100%" : "0% 100%" }}
                    transition={{ duration: 0.45 }}
                    className="bg-gradient-to-r from-clay/30 to-clay/30 bg-no-repeat"
                  >
                    {line.key}
                  </motion.span>
                )}
                {line.after}
              </span>
            </motion.div>
          ))}
        </div>
        <div className="border-t border-stone/40 bg-ivory-light p-5 sm:p-7 md:border-l md:border-t-0 dark:border-white/10 dark:bg-white/[0.03]">
          <p className="mb-4 font-anthropic-serif text-[20px] text-slate-dark dark:text-white">Action items</p>
          <div className="flex flex-col gap-2.5">
            {ITEMS.map((item, i) => {
              const on = step >= i + 5;
              return (
                <motion.div
                  key={item.task}
                  initial={false}
                  animate={{ opacity: on ? 1 : 0, x: on ? 0 : -36, scale: on ? 1 : 0.96 }}
                  transition={{ type: "spring", stiffness: 240, damping: 26 }}
                  className="flex items-center gap-3 rounded-xl border border-stone/40 bg-white px-3.5 py-3 dark:border-white/10 dark:bg-white/5"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-clay/15 text-clay-deep dark:text-clay">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-[14px] leading-snug text-slate-dark dark:text-white">
                    {item.task}
                    <span className="block text-[13px] text-slate-medium dark:text-white/60">{item.owner}</span>
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
