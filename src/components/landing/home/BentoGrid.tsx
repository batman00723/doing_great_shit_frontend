import { RevealOnScroll } from "@/components/landing/AnimatedSections";
import { ActionsTile } from "./ActionsTile";
import { AskTile } from "./AskTile";
import { AudioTile } from "./AudioTile";
import { EmailTile } from "./EmailTile";
import { HistoryTile } from "./HistoryTile";
import { PrivateTile } from "./PrivateTile";

export function BentoGrid() {
  return (
    <section id="capabilities" className="mx-auto w-full max-w-[1280px] scroll-mt-20 px-4 pb-24 pt-14 sm:px-6 md:pb-32 md:pt-20">
      <RevealOnScroll className="mb-12 max-w-[960px] md:mb-16">
        <h2 className="font-anthropic-serif text-[42px] leading-[1.08] tracking-tight text-balance text-slate-dark sm:text-[60px] dark:text-white">
          Intelligence that <em className="text-clay-deep dark:text-clay">works for you.</em>
        </h2>
        <p className="mt-5 font-anthropic-sans text-[18px] leading-relaxed text-slate-medium dark:text-white/65">
          Go on, poke around. Every box below works, with a made-up customer.
        </p>
      </RevealOnScroll>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        <AskTile />
        <ActionsTile />
        <EmailTile />
        <HistoryTile />
        <PrivateTile />
        <AudioTile />
      </div>
    </section>
  );
}
