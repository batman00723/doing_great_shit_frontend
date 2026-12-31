"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, type FocusEvent, type ReactNode } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * The footer lies still behind the page, and the end of the page slides up and
 * uncovers it. A footer higher than the screen stops with its upper edge at the
 * top, so that all of it can be read. `lead` drifts into place while it comes out.
 */
export function RevealFooter({
  background,
  lead,
  children,
}: {
  background: ReactNode;
  lead: ReactNode;
  children: ReactNode;
}) {
  const end = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: end, offset: ["start end", "start 0.15"] });
  const y = useTransform(scrollYProgress, [0, 1], [-110, 0]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.8], [0, 1]);

  useEffect(() => {
    const footer = root.current;
    if (!footer) return;
    const size = new ResizeObserver(() =>
      footer.style.setProperty("--footer-height", `${footer.offsetHeight}px`),
    );
    size.observe(footer);
    return () => size.disconnect();
  }, []);

  // The keyboard has reached a link that is still covered: the page makes room.
  const uncover = (e: FocusEvent<HTMLElement>) => {
    if (!end.current) return;
    const covered = end.current.getBoundingClientRect().top - e.target.getBoundingClientRect().top;
    if (covered > 0) window.scrollBy({ top: covered + 24, behavior: "instant" });
  };

  return (
    <>
      <div ref={end} aria-hidden />
      <footer
        ref={root}
        onFocus={uncover}
        className="sticky bottom-[min(0px,calc(100svh-var(--footer-height,0px)))] z-0 w-full overflow-hidden bg-[#0a0a09] pt-[120px] md:pt-[150px]"
      >
        {background}
        <motion.div style={reduced ? undefined : { y, opacity }} className="relative z-10">
          {lead}
        </motion.div>
        {children}
      </footer>
    </>
  );
}
