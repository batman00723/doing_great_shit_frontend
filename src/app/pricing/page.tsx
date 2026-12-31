import type { Metadata } from "next";
import { Check } from "lucide-react";
import Link from "next/link";
import { PublicShell } from "@/components/landing/home/PublicShell";
import { Rise } from "@/components/landing/home/Rise";
import { Swing } from "@/components/landing/home/Swing";

export const metadata: Metadata = {
  title: "Pricing | Smriti",
  description: "Smriti is free while it is being built.",
};

const INCLUDED = [
  "Reports from transcripts and recordings",
  "Action items, decisions and risks from each call",
  "Chat with all of your past calls",
  "Reports sent to customers by email",
  "Your whole team, each with their own calls",
];

export default function PricingPage() {
  return (
    <PublicShell>
      <section className="grid grid-cols-1 w-full max-w-[1280px] items-start gap-16 px-6 pb-32 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Rise className="pt-20 lg:pt-32">
          <h1 className="text-[56px] leading-[1.02] tracking-tight text-balance text-slate-dark sm:text-[84px] dark:text-white">
            Gareebo ke liye <span className="text-clay-deep dark:text-clay">free hai.</span>
          </h1>
          <p className="mt-7 max-w-[480px] font-anthropic-sans text-[18px] leading-relaxed text-slate-medium dark:text-white/70">
            For everyone else too. There is one plan, it costs nothing while Smriti is being built, and it asks for no card.
          </p>
          <ul className="mt-9 flex flex-col gap-3.5 font-anthropic-sans text-[17px] text-slate-dark dark:text-white/90">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check className="mt-1 size-[18px] shrink-0 text-clay-deep dark:text-clay" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/register"
            className="mt-10 inline-flex min-h-13 items-center rounded-full bg-slate-dark px-8 font-anthropic-sans text-[16px] font-medium text-white transition-[background-color,scale] hover:bg-black active:scale-[0.96] dark:bg-white dark:text-slate-dark dark:hover:bg-ivory-medium"
          >
            Create a free account
          </Link>
        </Rise>
        <Swing className="mx-auto flex flex-col items-center">
          <span aria-hidden className="h-28 w-px bg-slate-medium lg:h-40 dark:bg-white/50" />
          <div className="relative w-[290px] bg-clay px-8 pb-12 pt-24 text-center text-slate-dark drop-shadow-[0_30px_30px_rgba(60,30,10,0.35)] [clip-path:polygon(24%_0,76%_0,100%_15%,100%_100%,0_100%,0_15%)] sm:w-[350px]">
            <span aria-hidden className="absolute left-1/2 top-7 size-8 -translate-x-1/2 rounded-full bg-ivory-medium shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] dark:bg-[#0a0a0a]" />
            <p className="font-anthropic-serif lining-nums text-[116px] leading-none tracking-tight sm:text-[144px]">₹0</p>
            <p className="mt-5 text-[30px] leading-tight" style={{ fontFamily: "var(--font-caveat), cursive" }}>
              no card, no trial clock
            </p>
          </div>
        </Swing>
      </section>
    </PublicShell>
  );
}
