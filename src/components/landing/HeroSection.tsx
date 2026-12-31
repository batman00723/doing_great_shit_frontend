"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductWindow } from "./home/ProductWindow";

const EASE = [0.16, 1, 0.3, 1] as const;

function Word({ children, i, className = "" }: { children: string; i: number; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.18em] -mb-[0.18em]">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: i * 0.07, ease: EASE }}
        className={`inline-block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function HeroSection() {
  const accent = "text-clay-deep dark:text-clay";

  return (
    <section className="relative w-full overflow-hidden px-4 pt-14 sm:px-6 sm:pt-20">
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 top-1/4 bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,rgba(217,119,87,0.30),rgba(245,227,199,0.45)_50%,transparent_75%)] dark:bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,rgba(217,119,87,0.20),transparent_72%)]"
      />
      <div className="relative mx-auto flex max-w-[1080px] flex-col items-center text-center">
        <h1 className="font-anthropic-serif text-[50px] leading-[1.04] tracking-tight text-slate-dark sm:text-[76px] lg:text-[92px] dark:text-white">
          <Word i={0}>Unfair</Word> <Word i={1}>advantage</Word>
          <br />
          <Word i={2}>on</Word> <Word i={3} className={accent}>every</Word> <Word i={4} className={accent}>call.</Word>
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
          className="flex flex-col items-center font-anthropic-sans"
        >
          <p className="mt-6 max-w-[560px] text-[18px] leading-relaxed text-slate-medium sm:text-[20px] dark:text-white/70">
            We listen to your meetings so you don&rsquo;t have to. Never drop the ball on a client promise again.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <motion.div whileTap={{ scale: 0.96 }}>
              <Link
                href="/register"
                className="group inline-flex min-h-13 items-center gap-2.5 rounded-full bg-slate-dark px-8 text-[16px] font-medium text-white transition-colors hover:bg-black dark:bg-white dark:text-slate-dark dark:hover:bg-ivory-medium"
              >
                Give it a spin
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </Link>
            </motion.div>
            <motion.div whileTap={{ scale: 0.96 }}>
              <Link
                href="/login"
                className="inline-flex min-h-13 items-center rounded-full border border-slate-dark/25 px-8 text-[16px] font-medium text-slate-dark transition-colors hover:border-slate-dark/60 dark:border-white/25 dark:text-white dark:hover:border-white/60"
              >
                Sign in
              </Link>
            </motion.div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: EASE }}
          className="mt-14 w-full pb-28"
        >
          <ProductWindow />
        </motion.div>
      </div>
    </section>
  );
}
