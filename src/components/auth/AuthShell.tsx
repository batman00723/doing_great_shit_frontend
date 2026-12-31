"use client";

import { motion, MotionConfig } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Tape3D } from "@/components/dashboard/meetings/Tape3D";

/** Sign-in and sign-up: the form, and a tape whose label is written while the user types. */
export function AuthShell({ title, note, label, children }: { title: string; note: ReactNode; label: string; children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grid min-h-screen bg-ivory-light text-slate-dark lg:grid-cols-2">
        <div className="relative isolate hidden overflow-hidden bg-[radial-gradient(ellipse_90%_70%_at_50%_60%,#f3c3a8,#eed3b6_55%,#e8dac3)] lg:flex lg:flex-col lg:justify-center">
          <span aria-hidden className="absolute -left-24 top-[12%] -z-10 h-[240px] w-[420px] -rotate-[18deg] rounded-xl bg-slate-dark/25 blur-[14px]" />
          <span aria-hidden className="absolute -bottom-20 -right-28 z-10 h-[250px] w-[440px] rotate-[14deg] rounded-xl bg-slate-dark/60 blur-[18px]" />
          <Link href="/" className="absolute left-10 top-8 font-anthropic-sans text-[13px] font-bold uppercase tracking-[0.2em]">
            Smriti
          </Link>
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 90, damping: 18 }}>
            <Tape3D label={label} tapeKey="auth" stage="mx-auto aspect-[1.35] w-full max-w-[660px]" />
          </motion.div>
        </div>
        <main className="flex flex-col px-6 py-7 sm:px-12 lg:justify-center">
          <Link href="/" className="mb-14 inline-flex min-h-11 items-center self-start font-anthropic-sans text-[13px] font-bold uppercase tracking-[0.2em] lg:hidden">
            Smriti
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 28 }}
            className="mx-auto w-full max-w-[420px]"
          >
            <h1 className="text-[46px] leading-[1.05] tracking-tight">{title}</h1>
            <p className="mb-9 mt-3 font-anthropic-sans text-[15px] text-slate-medium">{note}</p>
            {children}
          </motion.div>
        </main>
      </div>
    </MotionConfig>
  );
}
