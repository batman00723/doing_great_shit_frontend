"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { greeting } from "@/components/app/UserContext";
import { useSignedInName } from "@/lib/useVisitor";
import { CardFile } from "./home/CardFile";
import { EntryLabel, EntryLink } from "./home/EntryLink";
import { HeroDepth } from "./home/HeroDepth";

const EASE = [0.16, 1, 0.3, 1] as const;

const HELLOS = [
  "Ciao! Your calls are right where you left them.",
  "Namaste! Ready to pick up where you stopped?",
  "Hola! Which customer comes first today?",
  "Bonjour! Coffee first, then the follow-ups.",
  "Hey, good to see you again. What did you promise last time?",
  "Aloha! Your notes kept themselves tidy.",
];
let hello: string | undefined;

/** One of the lines, picked anew on every visit and kept while the page is open. */
const pickHello = () => (hello ??= HELLOS[Math.floor(Math.random() * HELLOS.length)]);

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
  const name = useSignedInName();
  const visitor = name === null;

  return (
    <section
      className="relative isolate min-h-[calc(100svh+3px)] w-full overflow-hidden px-6 pb-[490px] pt-12 sm:pt-16 lg:pb-[470px] [@media(max-height:760px)]:pt-8"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_75%_100%,rgba(217,119,87,0.28),rgba(245,227,199,0.45)_50%,transparent_100%)] dark:bg-[radial-gradient(ellipse_70%_70%_at_75%_100%,rgba(217,119,87,0.20),transparent_100%)]"
      />
      <HeroDepth layer="far" />
      <div className="relative mx-auto flex max-w-[1232px] flex-col items-start">
        <h1 data-keep-clear className="max-w-full font-anthropic-serif text-[50px] [overflow-wrap:anywhere] leading-[1.04] tracking-tight text-slate-dark sm:text-[76px] lg:text-[92px] lg:[@media(max-height:760px)]:text-[72px] dark:text-white">
          {visitor ? (
            <Fragment key="visitor">
              <Word i={0}>Unfair</Word> <Word i={1}>advantage</Word>
              <br />
              <Word i={2}>on</Word> <Word i={3} className={accent}>every</Word> <Word i={4} className={accent}>call.</Word>
            </Fragment>
          ) : (
            <Fragment key="user">
              <Word i={0}>{greeting().split(" ")[0]}</Word> <Word i={1}>{greeting().split(" ")[1] + (name ? "," : ".")}</Word>
              {name && (
                <>
                  <br />
                  <Word i={2} className={accent}>{`${name}.`}</Word>
                </>
              )}
            </Fragment>
          )}
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
          className="flex flex-col items-start font-anthropic-sans"
        >
          <p data-keep-clear className="mt-6 max-w-[560px] text-[18px] leading-relaxed text-slate-medium sm:text-[20px] dark:text-white/70">
            {visitor
              ? "We listen to your meetings so you don’t have to. Never drop the ball on a client promise again."
              : pickHello()}
          </p>
          <div data-keep-clear className="mt-8 flex flex-wrap items-center gap-3">
            <motion.div whileTap={{ scale: 0.96 }}>
              <EntryLink
                className="group inline-flex min-h-13 items-center gap-2.5 rounded-full bg-slate-dark px-8 text-[16px] font-medium text-white transition-colors hover:bg-black dark:bg-white dark:text-slate-dark dark:hover:bg-ivory-medium"
              >
                <EntryLabel>Give it a spin</EntryLabel>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </EntryLink>
            </motion.div>
            {visitor && (
              <motion.div whileTap={{ scale: 0.96 }}>
                <Link
                  href="/login"
                  className="inline-flex min-h-13 items-center rounded-full border border-slate-dark/25 px-8 text-[16px] font-medium text-slate-dark transition-colors hover:border-slate-dark/60 dark:border-white/25 dark:text-white dark:hover:border-white/60"
                >
                  Sign in
                </Link>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
      <CardFile />
      <HeroDepth layer="near" />
      {/* The file sinks into the page instead of ending at a line. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[190px] bg-[linear-gradient(to_top,#f0eee6_0%,rgba(240,238,230,0.92)_22%,rgba(240,238,230,0.6)_48%,rgba(240,238,230,0.22)_75%,rgba(240,238,230,0)_100%)] dark:bg-[linear-gradient(to_top,#0a0a0a_0%,rgba(10,10,10,0.92)_22%,rgba(10,10,10,0.6)_48%,rgba(10,10,10,0.22)_75%,rgba(10,10,10,0)_100%)]"
      />
    </section>
  );
}
