"use client";

import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type PointerEvent } from "react";

/** Starts a chat from the dashboard. */
export function AskBar() {
  const router = useRouter();
  const [text, setText] = useState("");
  const x = useMotionValue(200);
  const y = useMotionValue(0);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(217,119,87,0.42), transparent 70%)`;

  const track = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - box.left);
    y.set(e.clientY - box.top);
  };
  const ask = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim()) router.push(`/dashboard/chat?q=${encodeURIComponent(text.trim())}`);
  };

  return (
    <section onPointerMove={track} aria-label="Ask your calls" className="relative overflow-hidden rounded-3xl bg-slate-dark p-6 sm:p-9">
      <motion.div aria-hidden style={{ background: glow }} className="absolute inset-0" />
      <div className="relative">
        <h2 className="text-[28px] leading-tight tracking-tight sm:text-[34px]">
          <span className="text-white">What did they say about…</span>
        </h2>
        <form onSubmit={ask} className="mt-6 flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 transition-shadow focus-within:shadow-[0_0_0_4px_rgba(217,119,87,0.45)]">
          <input
            aria-label="Ask about your calls"
            placeholder="pricing, a deadline, a name"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-w-0 flex-1 bg-transparent font-anthropic-sans text-[16px] text-slate-dark outline-none placeholder:text-slate-medium/80"
          />
          <button
            type="submit"
            aria-label="Ask"
            disabled={!text.trim()}
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-clay-deep text-white transition-[background-color,scale] hover:bg-[#a94e2f] active:scale-[0.96] disabled:cursor-default disabled:bg-stone disabled:text-slate-dark"
          >
            <ArrowUp className="size-5" aria-hidden />
          </button>
        </form>
      </div>
    </section>
  );
}
