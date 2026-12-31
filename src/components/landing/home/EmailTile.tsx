"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { Tile } from "./Tile";

type State = "idle" | "folding" | "sent";

export function EmailTile() {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const id = setTimeout(() => setState(state === "folding" ? "sent" : "idle"), state === "folding" ? 750 : 2200);
    return () => clearTimeout(id);
  }, [state]);

  const tucked = state !== "idle";

  return (
    <Tile
      index={0}
      tone="oat"
      title="Email report"
      text="Read the report, edit it if you like, and send it to your customer."
    >
      <div className="flex flex-col items-center gap-6 font-anthropic-sans">
        <div aria-hidden className="relative h-[170px] w-[220px]">
          <div className="absolute inset-x-0 bottom-0 h-[104px] rounded-xl bg-[#cdb99f] dark:bg-[#4a4034]" />
          <motion.div
            initial={false}
            animate={{ y: tucked ? 32 : 0, scaleY: tucked ? 0.72 : 1 }}
            transition={{ type: "spring", stiffness: 170, damping: 22 }}
            className="absolute inset-x-5 top-0 h-[130px] origin-bottom rounded-lg bg-white p-4 dark:bg-ivory-light"
          >
            <p className="font-anthropic-serif text-[14px] text-slate-dark">Northwind, pricing call</p>
            {[92, 78, 86, 60].map((w) => (
              <span key={w} style={{ width: `${w}%` }} className="mt-2.5 block h-1.5 rounded-full bg-stone/70" />
            ))}
          </motion.div>
          <svg viewBox="0 0 220 104" className="absolute inset-x-0 bottom-0 h-[104px] w-full" fill="none">
            <path
              d="M0 12 110 66 220 12V92a12 12 0 0 1-12 12H12A12 12 0 0 1 0 92Z"
              className="fill-[#f6ecdf] dark:fill-[#6b5d4c]"
            />
          </svg>
          <AnimatePresence>
            {state === "sent" && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
                className="absolute -bottom-3 -right-3 flex size-10 items-center justify-center rounded-full bg-clay-deep text-white"
              >
                <Check className="size-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => state === "idle" && setState("folding")}
          className="inline-flex min-h-11 w-[150px] cursor-pointer items-center justify-center gap-2 rounded-full bg-slate-dark text-[14px] font-medium text-white dark:bg-white dark:text-slate-dark"
        >
          <Send className="size-4" aria-hidden />
          <span aria-live="polite">{state === "sent" ? "Sent" : "Send report"}</span>
        </motion.button>
      </div>
    </Tile>
  );
}
