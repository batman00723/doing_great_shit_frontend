"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { ProductWindow } from "./ProductWindow";

const STEPS = [
  { title: "Upload", text: "Add a recording or paste a transcript, and pick the customer." },
  { title: "Analyse", text: "Smriti writes the report in the background while you get on with your day." },
  { title: "Ask", text: "Send the report, then ask about that call whenever you need it." },
];

export function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <section id="how" className="mx-auto w-full max-w-[1280px] scroll-mt-20 px-6 pb-28 pt-8 md:pb-40">
      <h2 className="mb-14 font-anthropic-serif text-[42px] leading-[1.08] tracking-tight text-slate-dark sm:text-[60px] dark:text-white">
        How it works
      </h2>
      <ol ref={ref} className="relative grid gap-12 md:grid-cols-3 md:gap-10">
        <span aria-hidden className="absolute bottom-0 left-[21px] top-0 w-0.5 bg-stone/60 md:bottom-auto md:left-0 md:right-0 md:top-[21px] md:h-0.5 md:w-auto dark:bg-white/15" />
        <motion.span aria-hidden style={{ scaleY: progress }} className="absolute bottom-0 left-[21px] top-0 w-0.5 origin-top bg-clay-deep md:hidden" />
        <motion.span aria-hidden style={{ scaleX: progress }} className="absolute left-0 right-0 top-[21px] hidden h-0.5 origin-left bg-clay-deep md:block" />
        {STEPS.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 220, damping: 28, delay: i * 0.08 }}
            className="relative flex gap-5 md:flex-col md:gap-6"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-slate-dark font-anthropic-sans text-[15px] font-medium text-white ring-8 ring-ivory-medium dark:bg-white dark:text-slate-dark dark:ring-[#0a0a0a]">
              {i + 1}
            </span>
            <div>
              <h3 className="font-anthropic-serif text-[28px] leading-tight text-slate-dark dark:text-white">{step.title}</h3>
              <p className="mt-2 max-w-[34ch] font-anthropic-sans text-[16px] leading-relaxed text-slate-medium dark:text-white/65">
                {step.text}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
      <div className="mt-16 md:mt-20">
        <ProductWindow />
      </div>
    </section>
  );
}
