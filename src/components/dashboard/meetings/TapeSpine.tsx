"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { formatDate, stickerFor, titleOf, type Meeting } from "./types";
import { StatusNote } from "./StatusNote";

/** One tape seen from its long edge, lying in the stack. */
export function TapeSpine({
  meeting,
  index,
  active,
  onPick,
}: {
  meeting: Meeting;
  index: number;
  active: boolean;
  onPick: () => void;
}) {
  const nudge = ((meeting.meeting_id * 7) % 5) * 2;

  return (
    <motion.li
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 26, delay: Math.min(index, 10) * 0.04 }}
      className="relative"
      style={{ zIndex: active ? 1 : 0 }}
    >
      <motion.div
        initial={false}
        animate={{ x: active ? 22 : nudge }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        whileTap={{ scale: 0.985 }}
        className="mr-6"
      >
        <Link
          href={`/dashboard/meeting/${meeting.meeting_id}`}
          onPointerEnter={onPick}
          onFocus={onPick}
          className={`flex h-[72px] items-center gap-3 rounded-[5px] bg-gradient-to-b from-[#3a3a38] via-[#232322] to-[#161615] px-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(0,0,0,0.6)] outline-offset-4 transition-shadow duration-200 focus-visible:outline-2 focus-visible:outline-clay-deep ${active ? "drop-shadow-[0_10px_14px_rgba(60,30,10,0.35)]" : ""}`}
        >
          <span aria-hidden className="hidden h-9 w-2.5 shrink-0 rounded-[2px] bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.14)_0_1px,transparent_1px_4px)] sm:block" />
          <span className="flex h-[52px] min-w-0 flex-1 items-stretch overflow-hidden rounded-[3px] bg-[#faf5ea] text-slate-dark">
            <span aria-hidden className={`w-2.5 shrink-0 ${stickerFor(meeting.customer.id)}`} />
            <span className="flex min-w-0 flex-1 flex-col justify-center px-3">
              <span
                className="truncate text-[23px] leading-[1.1]"
                style={{ fontFamily: "var(--font-caveat), cursive" }}
              >
                {titleOf(meeting)}
              </span>
              <span className="truncate font-anthropic-sans text-[13px] leading-[1.35] text-slate-medium">
                {meeting.customer.customer_name}
              </span>
            </span>
            <span className="flex shrink-0 flex-col items-end justify-center gap-0.5 pr-3 font-anthropic-sans text-[13px] tabular-nums text-slate-medium">
              {formatDate(meeting.meeting_date, { month: "short", day: "numeric" })}
              <StatusNote status={meeting.status} />
            </span>
          </span>
          <span aria-hidden className="hidden h-9 w-2.5 shrink-0 rounded-[2px] bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.14)_0_1px,transparent_1px_4px)] sm:block" />
        </Link>
      </motion.div>
    </motion.li>
  );
}
