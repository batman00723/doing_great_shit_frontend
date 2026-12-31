"use client";

import { motion } from "motion/react";
import { Lock, LockOpen } from "lucide-react";
import { useState } from "react";
import { Tile } from "./Tile";

const REPS = [
  { name: "Asha", calls: ["Northwind", "Kite Labs", "Oakline"] },
  { name: "Ravi", calls: ["Bluebird", "Fernway", "Tidal"] },
  { name: "Noor", calls: ["Copperleaf", "Mintworks", "Harbor"] },
];

export function PrivateTile() {
  const [active, setActive] = useState(0);

  return (
    <Tile
      index={2}
      tone="ink"
      title="Private workspace"
      text="Each rep searches only their own meetings. Other teams and companies stay out."
    >
      <div className="relative grid grid-cols-3 font-anthropic-sans">
        {[1, 2].map((n) => (
          <motion.span
            key={n}
            aria-hidden
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 + n * 0.12, ease: [0.16, 1, 0.3, 1] }}
            style={{ left: `${(n * 100) / 3}%` }}
            className="absolute inset-y-0 w-px origin-top bg-white/20"
          />
        ))}
        {REPS.map((rep, i) => {
          const on = active === i;
          const Icon = on ? LockOpen : Lock;
          return (
            <button
              key={rep.name}
              type="button"
              aria-pressed={on}
              aria-label={`View as ${rep.name}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className="flex min-w-0 cursor-pointer flex-col items-center gap-3 px-1.5 py-3"
            >
              <motion.span
                key={on ? "open" : "shut"}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 420, damping: 18 }}
                className={`flex size-10 items-center justify-center rounded-full transition-colors ${on ? "bg-clay-deep text-white" : "bg-white/10 text-white/60"}`}
              >
                <Icon className="size-4" aria-hidden />
              </motion.span>
              <span className="text-[14px] font-medium text-white">{rep.name}</span>
              <span
                aria-hidden={!on}
                className={`flex w-full flex-col gap-1.5 transition-[filter,opacity] duration-300 ${on ? "" : "opacity-35 blur-[5px]"}`}
              >
                {rep.calls.map((c) => (
                  <span key={c} className="truncate rounded-lg bg-white/10 px-1 py-2 text-center text-[12px] text-white">
                    {c}
                  </span>
                ))}
              </span>
            </button>
          );
        })}
      </div>
    </Tile>
  );
}
