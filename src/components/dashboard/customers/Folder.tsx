"use client";

import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { CopyEmail, Logo, Status } from "./parts";
import { bareAddress, folderFor, webAddress, type Customer } from "./types";

/** A paper folder. Its front tips open and the sheets inside slide up on hover, or while `open`. */
export function FolderShell({ tone, tab, open = false, children }: { tone: number; tab: ReactNode; open?: boolean; children: ReactNode }) {
  const { front, back } = folderFor(tone);
  const sheet = "absolute inset-x-4 top-[43px] h-28 rounded-lg bg-[#fffdf8] shadow-[0_1px_4px_rgba(60,30,10,0.2)] transition-transform duration-300 ease-out";
  return (
    <div className="group relative isolate flex h-full flex-col pt-8 [perspective:2200px]">
      <span aria-hidden className={`absolute left-0 top-0 -z-10 h-14 w-[52%] rounded-t-2xl transition-colors duration-300 [clip-path:polygon(0_0,86%_0,100%_100%,0_100%)] ${back}`} />
      <span aria-hidden className={`absolute inset-x-0 bottom-0 top-8 -z-10 rounded-2xl rounded-tl-none transition-colors duration-300 ${back}`} />
      <div className="absolute left-4 top-0 flex h-8 items-center">{tab}</div>
      <span aria-hidden className={`${sheet} rotate-[0.8deg] ${open ? "-translate-y-2.5" : "group-hover:-translate-y-2.5"}`} />
      <span
        aria-hidden
        className={`${sheet} -rotate-[0.6deg] bg-[repeating-linear-gradient(180deg,transparent_0_11px,rgba(20,20,19,0.09)_11px_12px)] ${open ? "-translate-y-0.5" : "group-hover:-translate-y-0.5"}`}
      />
      <div
        className={`relative mt-4 flex flex-1 origin-bottom flex-col rounded-2xl p-5 shadow-[0_-2px_8px_rgba(60,30,10,0.12),0_10px_24px_-14px_rgba(60,30,10,0.5)] transition-[transform,background-color] duration-300 ease-out ${front} ${open ? "motion-safe:[transform:rotateX(-20deg)]" : "motion-safe:group-hover:[transform:rotateX(-20deg)]"}`}
      >
        {children}
      </div>
    </div>
  );
}

export function CustomerFolder({ customer: c, index }: { customer: Customer; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 240, damping: 26, delay: Math.min(index, 9) * 0.05 }}
    >
      <FolderShell tone={c.id} tab={<Status status={c.status} />}>
        <div className="flex items-center gap-4">
          <Logo name={c.customer_name} image={c.customer_image} />
          <div className="min-w-0">
            <h2 className="truncate text-[24px] leading-tight tracking-tight">
              <Link
                href={`/dashboard/customers/${c.id}`}
                className="rounded-sm outline-offset-4 after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-2 focus-visible:outline-clay-deep"
              >
                {c.customer_name}
              </Link>
            </h2>
            <p className="truncate font-anthropic-sans text-[14px] text-slate-medium">{c.industry || "No industry"}</p>
          </div>
        </div>
        <div className="mt-6 flex min-h-20 flex-col items-start justify-end">
          {c.email && <CopyEmail email={c.email} className="relative z-10" />}
          {c.website && (
            <a
              href={webAddress(c.website)}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 flex min-h-10 max-w-full items-center gap-2 font-anthropic-sans text-[14px] text-slate-dark underline-offset-4 hover:underline"
            >
              <span className="truncate">{bareAddress(c.website)}</span>
              <ExternalLink className="size-4 shrink-0" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </FolderShell>
    </motion.li>
  );
}
