"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Tile } from "./Tile";

const CALLS = [
  { when: "Jan", title: "First call", note: "Curious, but happy with their current tool." },
  { when: "Feb", title: "Demo", note: "Liked the reports. Asked about security." },
  { when: "Mar", title: "Pricing", note: "Wants annual billing and a discount." },
  { when: "Apr", title: "Contract", note: "Price agreed. IT review is the last step." },
];

export function HistoryTile() {
  const [active, setActive] = useState(CALLS.length - 1);
  const call = CALLS[active];

  return (
    <Tile
      index={1}
      title="Customer history"
      text="Each new report is compared with earlier calls, so you see what changed."
    >
      <div className="font-anthropic-sans">
        <div className="relative">
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-[12.5%] right-[12.5%] top-[21px] h-0.5 origin-left bg-stone dark:bg-white/20"
          />
          <div className="relative grid grid-cols-4">
            {CALLS.map((c, i) => (
              <button
                key={c.when}
                type="button"
                aria-pressed={active === i}
                aria-label={`${c.when}: ${c.title}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="flex cursor-pointer flex-col items-center gap-1 pb-2 text-[13px] text-slate-medium dark:text-white/65"
              >
                <span className="flex size-11 items-center justify-center">
                  <motion.span
                    initial={false}
                    animate={{ scale: active === i ? 1.5 : 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 22 }}
                    className={`size-3.5 rounded-full border-2 border-white transition-colors dark:border-[#161615] ${active === i ? "bg-clay-deep" : "bg-cloud-dark"}`}
                  />
                </span>
                {c.when}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 min-h-[104px] rounded-2xl bg-ivory-medium p-4 dark:bg-white/5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
            >
              <p className="font-anthropic-serif text-[18px] text-slate-dark dark:text-white">{call.title}</p>
              <p className="mt-1 text-[14px] leading-snug text-slate-medium dark:text-white/65">{call.note}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Tile>
  );
}
