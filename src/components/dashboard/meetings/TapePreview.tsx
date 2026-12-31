"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { StatusNote } from "./StatusNote";
import { Tape3D } from "./Tape3D";
import { formatDate, titleOf, type Meeting } from "./types";

export function TapePreview({ meeting }: { meeting: Meeting }) {
  return (
    <div>
      <Tape3D label={titleOf(meeting)} tapeKey={meeting.meeting_id} />
      <div className="mt-6">
        <h2 className="line-clamp-3 text-[28px] leading-[1.15] tracking-tight">{titleOf(meeting)}</h2>
        <p className="mt-2 font-anthropic-sans text-[15px] leading-relaxed text-slate-medium">
          {[meeting.customer.customer_name, meeting.customer.industry].filter(Boolean).join(", ")}
          <br />
          {formatDate(meeting.meeting_date, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
        </p>
        <div className="mt-5 flex items-center gap-5">
          <motion.div whileTap={{ scale: 0.96 }}>
            <Link
              href={`/dashboard/meeting/${meeting.meeting_id}`}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-slate-dark px-6 font-anthropic-sans text-[14px] font-medium text-white transition-colors hover:bg-black"
            >
              Open meeting
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </Link>
          </motion.div>
          <StatusNote status={meeting.status} />
        </div>
      </div>
    </div>
  );
}
