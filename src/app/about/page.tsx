import type { Metadata } from "next";
import { PublicShell } from "@/components/landing/home/PublicShell";
import { Rise } from "@/components/landing/home/Rise";

export const metadata: Metadata = {
  title: "About | Smriti",
  description: "Smriti remembers sales calls, so that people do not have to.",
};

const hand = { fontFamily: "var(--font-caveat), cursive" };

export default function AboutPage() {
  return (
    <PublicShell>
      <section className="grid grid-cols-1 w-full max-w-[1280px] items-center gap-16 px-6 pb-36 pt-20 lg:grid-cols-2 lg:pt-28">
        <Rise>
          <h1 className="text-[56px] leading-[1.02] tracking-tight text-slate-dark sm:text-[84px] dark:text-white">
            <span lang="sa" className="block text-clay-deep dark:text-clay">
              स्मृति
            </span>
            means memory.
          </h1>
          <p className="mt-8 max-w-[500px] font-anthropic-sans text-[18px] leading-relaxed text-slate-medium dark:text-white/70">
            A good sales call is full of small promises. A week later half of them are gone. Smriti reads the transcript or listens to the
            recording, writes down who promised what, and answers when you ask months later.
          </p>
        </Rise>
        <div className="relative mx-auto w-full max-w-[470px]">
          <Rise tilt={5} delay={0.05} className="absolute inset-0 rounded-[4px] bg-oat-warm shadow-[0_16px_40px_-18px_rgba(60,30,10,0.5)]">
            {null}
          </Rise>
          <Rise
            tilt={-2}
            delay={0.15}
            className="relative rounded-[4px] bg-[#fffdf6] bg-[repeating-linear-gradient(180deg,transparent_0_43px,rgba(20,20,19,0.1)_43px_44px)] px-8 pb-12 pt-[52px] text-slate-dark shadow-[0_26px_54px_-20px_rgba(60,30,10,0.55)] sm:px-11"
          >
            <div className="text-[31px] leading-[44px]" style={hand}>
              <p>Hi, I&rsquo;m Smriti.</p>
              <p className="mt-[44px]">Aman made me.</p>
              <p>He asked me to add that he is a genius.</p>
              <p className="mt-[44px]">I remember everything, so I remember that too.</p>
            </div>
          </Rise>
        </div>
      </section>
    </PublicShell>
  );
}
