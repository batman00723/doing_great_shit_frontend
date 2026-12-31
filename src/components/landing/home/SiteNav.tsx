"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useSignedInName } from "@/lib/useVisitor";
import { EntryLabel, EntryLink } from "./EntryLink";

const LINKS = [
  { href: "/#capabilities", label: "Features" },
  { href: "/#how", label: "How it works" },
  { href: "/login", label: "Sign in" },
];

export function SiteNav() {
  const [hovered, setHovered] = useState<string | null>(null);
  const visitor = useSignedInName() === null;

  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-50 w-full border-b border-stone/30 bg-ivory-medium/90 backdrop-blur-sm transition-colors duration-500 dark:border-white/10 dark:bg-[#0a0a0a]/90"
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-2 font-anthropic-sans">
        <Link href="/" className="text-[13px] font-bold uppercase tracking-[0.2em] text-slate-dark dark:text-white">
          Smriti
        </Link>
        <div className="hidden items-center gap-2 md:flex" onPointerLeave={() => setHovered(null)}>
          {LINKS.filter((link) => visitor || link.href !== "/login").map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onPointerEnter={() => setHovered(link.href)}
              onFocus={() => setHovered(link.href)}
              onBlur={() => setHovered(null)}
              className="relative px-4 py-2.5 text-[14px] font-medium text-slate-medium transition-colors hover:text-slate-dark dark:text-white/70 dark:hover:text-white"
            >
              {link.label}
              {hovered === link.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-4 bottom-1.5 h-0.5 rounded-full bg-clay"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeToggle />
          <motion.div whileTap={{ scale: 0.96 }}>
            <EntryLink
              className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full bg-slate-dark px-4 sm:px-5 text-[14px] font-medium text-white transition-colors hover:bg-black dark:bg-white dark:text-slate-dark dark:hover:bg-ivory-medium"
            >
              <EntryLabel>Try Smriti</EntryLabel>
            </EntryLink>
          </motion.div>
        </div>
      </div>
    </nav>
  );
}
