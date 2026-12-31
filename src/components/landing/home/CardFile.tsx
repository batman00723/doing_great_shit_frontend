"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { SAMPLE_CALLS } from "./sampleCalls";

gsap.registerPlugin(useGSAP);

const SKEW = 14;
const SLOPE = Math.tan((SKEW * Math.PI) / 180);
const HOVER_LIFT = 46;
const OPEN_LIFT = 150;
const FIRST_OPEN = 0.66;

const COLORS = [
  "bg-white text-slate-dark",
  "bg-clay text-slate-dark",
  "bg-oat-warm text-slate-dark",
  "bg-slate-dark text-white dark:bg-slate-medium",
  "bg-manilla text-slate-dark",
];

type Layout = { count: number; width: number; left: number[]; top: number[]; maxLift: number[] };

function measure(section: HTMLElement): Layout {
  const box = section.getBoundingClientRect();
  const phone = box.width < 640;
  const count = phone ? 9 : box.width < 1024 ? 13 : SAMPLE_CALLS.length;
  const width = phone ? 230 : 290;
  const rise = phone ? 20 : 12;
  const start = -width * 0.12;
  const gap = (box.width - width * 0.75 - start) / (count - 1);
  const front = box.height - (phone ? 210 : 250);

  const blocks = [...section.querySelectorAll("[data-keep-clear]")].map((el) => {
    const r = el.getBoundingClientRect();
    return { left: r.left - box.left, right: r.right - box.left, bottom: r.bottom - box.top };
  });

  const left = Array.from({ length: count }, (_, i) => start + i * gap);
  const top = left.map((_, i) => front - i * rise);
  // A card never rises over the headline, the text or the buttons.
  const maxLift = left.map((x, i) =>
    blocks
      .filter((b) => b.left < x + width && b.right > x)
      .reduce((lift, b) => Math.min(lift, Math.max(0, top[i] - b.bottom - 16)), OPEN_LIFT),
  );
  return { count, width, left, top, maxLift };
}

/**
 * A long file of call cards standing on edge. Cards lift in a wave under the
 * pointer, and the chosen one comes out of the file with its notes showing.
 */
export function CardFile() {
  const root = useRef<HTMLUListElement>(null);
  const layout = useRef<Layout | null>(null);
  const lifts = useRef<((value: number) => void)[]>([]);
  const hovered = useRef<number | null>(null);
  const opened = useRef<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [tabStop, setTabStop] = useState(0);

  const settle = () => {
    const l = layout.current;
    if (!l) return;
    for (let i = 0; i < l.count; i++) {
      const wave = hovered.current === null ? 0 : HOVER_LIFT * Math.exp(-(((i - hovered.current) / 1.7) ** 2));
      const away = opened.current === null ? null : Math.abs(i - opened.current);
      const pulled = away === 0 ? OPEN_LIFT : away === 1 ? 26 : away === 2 ? 10 : 0;
      lifts.current[i]?.(-Math.min(l.maxLift[i], Math.max(wave, pulled)));
    }
  };

  const choose = (i: number | null) => {
    opened.current = i;
    setOpen(i);
    if (i !== null) setTabStop(i);
    settle();
  };

  useGSAP(
    () => {
      const list = root.current;
      const host = list?.closest("section");
      if (!host || !list) return;
      const items = gsap.utils.toArray<HTMLElement>("li", list);
      const cards = items.map((item) => item.querySelector("button")!);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Each card runs on a slightly different clock, so the wave trails the pointer.
      lifts.current = cards.map((card, i) =>
        reduced
          ? (value: number) => void gsap.set(card, { y: value })
          : gsap.quickTo(card, "y", { duration: 0.5 + (i % 4) * 0.07, ease: "power3" }),
      );

      const place = () => {
        const l = measure(host);
        layout.current = l;
        items.forEach((item, i) => {
          const shown = i < l.count;
          gsap.set(item, { display: shown ? "block" : "none" });
          if (shown) gsap.set(item, { x: l.left[i], y: l.top[i], width: l.width, skewY: SKEW, transformOrigin: "0 0" });
        });
        if (opened.current !== null && opened.current >= l.count) choose(null);
        else settle();
      };
      place();
      gsap.set(list, { autoAlpha: 1 });

      const first = Math.round((layout.current!.count - 1) * FIRST_OPEN);
      const showFirst = () => {
        if (opened.current === null && hovered.current === null) choose(first);
      };
      if (reduced) showFirst();
      else {
        const inner = items.map((item) => item.firstElementChild);
        gsap.from(inner, {
          y: 420,
          duration: 1.1,
          ease: "power3.out",
          stagger: { each: 0.035, from: "end" },
          delay: 0.25,
          onComplete: showFirst,
        });
      }

      const observer = new ResizeObserver(place);
      // The text differs for a signed-in user, and the cards must stay clear of it.
      const text = host.querySelector("[data-keep-clear]")?.parentElement;
      if (text) observer.observe(text);
      observer.observe(host);
      return () => observer.disconnect();
    },
    { scope: root },
  );

  useEffect(() => {
    const host = root.current?.closest("section");
    if (!host) return;

    const move = (e: PointerEvent) => {
      const l = layout.current;
      if (!l) return;
      const box = host.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      let hit: number | null = null;
      for (let i = 0; i < l.count && hit === null; i++) {
        const inside = x >= l.left[i] && x <= l.left[i] + l.width;
        if (inside && y >= l.top[i] + (x - l.left[i]) * SLOPE - HOVER_LIFT) hit = i;
      }
      if (hit === hovered.current) return;
      hovered.current = hit;
      settle();
    };
    const leave = () => {
      hovered.current = null;
      settle();
    };

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointercancel", leave);
    };
  });

  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key === "Escape") return choose(null);
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const count = layout.current?.count ?? 0;
    if (!step || !count) return;
    e.preventDefault();
    const next = (Math.min(tabStop, count - 1) + step + count) % count;
    setTabStop(next);
    root.current?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
  };

  return (
    <ul
      ref={root}
      onKeyDown={onKeyDown}
      aria-label="Sample calls. Use the arrow keys to move between them."
      className="pointer-events-none invisible absolute inset-0 font-anthropic-sans"
    >
      {SAMPLE_CALLS.map((call, i) => {
        const on = open === i;
        return (
          <li key={call.company} style={{ zIndex: SAMPLE_CALLS.length - i }} className="absolute left-0 top-0">
            <div>
              <button
                type="button"
                tabIndex={tabStop === i ? 0 : -1}
                aria-expanded={on}
                onClick={() => choose(on ? null : i)}
                onFocus={(e) => {
                  if (!e.currentTarget.matches(":focus-visible")) return;
                  hovered.current = i;
                  settle();
                }}
                onBlur={() => {
                  hovered.current = null;
                  settle();
                }}
                className={`pointer-events-auto relative block h-[640px] w-full cursor-pointer touch-pan-y rounded-t-2xl border border-black/10 px-4 pt-2 text-left align-top shadow-[0_-10px_34px_-10px_rgba(60,30,10,0.45),6px_-2px_18px_-8px_rgba(60,30,10,0.4)] -outline-offset-4 will-change-transform dark:border-white/15 ${COLORS[i % COLORS.length]}`}
              >
                <span
                  aria-hidden
                  style={{ opacity: on ? 0 : (i / SAMPLE_CALLS.length) * 0.42 }}
                  className="pointer-events-none absolute inset-0 rounded-t-2xl bg-[#f3dcc6] transition-opacity duration-300 dark:bg-[#0a0a0a]"
                />
                <span className="relative flex h-full flex-col justify-start">
                  <span className="flex items-baseline justify-between gap-3 text-[13px] leading-5">
                    <span className="font-medium">{call.company}</span>
                    <span className="tabular-nums">{call.date}</span>
                  </span>
                  <span
                    aria-hidden={!on}
                    className={`mt-3 block transition-opacity duration-300 ${on ? "opacity-100 delay-150" : "opacity-0"}`}
                  >
                    <span className="block font-anthropic-serif text-[19px] leading-[1.25]">{call.summary}</span>
                    <span className="mt-3 block text-[14px] leading-5">Next: {call.next}</span>
                  </span>
                </span>
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
