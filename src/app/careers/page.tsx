import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PublicShell } from "@/components/landing/home/PublicShell";
import { Rise } from "@/components/landing/home/Rise";

export const metadata: Metadata = {
  title: "Careers | Smriti",
  description: "Smriti is not hiring. The person who built it is looking for a job.",
};

const FACTS = [
  ["Looking for", "AI engineer"],
  ["Where", "Open to relocation"],
  ["When", "As soon as possible"],
  ["Sample of work", "The site you are on"],
];

export default function CareersPage() {
  return (
    <PublicShell>
      <section className="grid grid-cols-1 w-full max-w-[1280px] items-center gap-16 px-6 pb-36 pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:pt-28">
        <Rise>
          <h1 className="text-[56px] leading-[1.02] tracking-tight text-balance text-slate-dark sm:text-[84px] dark:text-white">
            We are not hiring. <span className="text-clay-deep dark:text-clay">You should be.</span>
          </h1>
          <p className="mt-8 max-w-[500px] font-anthropic-sans text-[18px] leading-relaxed text-slate-medium dark:text-white/70">
            Smriti is built by one person, from the retrieval pipeline to this button. That person needs a job.
          </p>
          <a
            href="https://www.linkedin.com/in/amanmishra232005/"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex min-h-13 items-center gap-2 rounded-full bg-slate-dark px-8 font-anthropic-sans text-[16px] font-medium text-white transition-[background-color,scale] hover:bg-black active:scale-[0.96] dark:bg-white dark:text-slate-dark dark:hover:bg-ivory-medium"
          >
            Write to Aman on LinkedIn
            <ArrowUpRight className="size-[18px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </Rise>
        <div className="relative mx-auto w-full max-w-[440px] pt-9">
          <span aria-hidden className="absolute left-0 top-0 h-16 w-1/2 rounded-t-2xl bg-[#cf7f61] [clip-path:polygon(0_0,86%_0,100%_100%,0_100%)]" />
          <span className="absolute left-5 top-2 font-anthropic-sans text-[14px] font-medium text-slate-dark">One candidate</span>
          <div className="relative rounded-2xl rounded-tl-none bg-[#cf7f61] p-4 shadow-[0_30px_60px_-26px_rgba(60,30,10,0.7)]">
            <Rise tilt={-1.5} delay={0.15} className="rounded-lg bg-[#fffdf6] p-7 text-slate-dark shadow-[0_10px_24px_-10px_rgba(60,30,10,0.55)] sm:p-9">
              <p className="font-anthropic-serif text-[38px] leading-none tracking-tight">Aman Mishra</p>
              <dl className="mt-7 flex flex-col gap-5">
                {FACTS.map(([term, fact]) => (
                  <div key={term}>
                    <dt className="font-anthropic-sans text-[14px] text-slate-medium">{term}</dt>
                    <dd className="text-[28px] leading-tight" style={{ fontFamily: "var(--font-caveat), cursive" }}>
                      {fact}
                    </dd>
                  </div>
                ))}
              </dl>
            </Rise>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
