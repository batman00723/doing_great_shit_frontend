import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";

/** Every public page: the navigation, the page itself, and the footer behind its end. */
export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate w-full">
        <main className="relative z-10 flex min-h-screen flex-col items-center overflow-clip rounded-b-[40px] bg-ivory-medium shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-colors duration-500 md:rounded-b-[80px] dark:border-b dark:border-white/15 dark:bg-[#0a0a0a]">
          <SiteNav />
          {children}
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
