"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { mediaUrl } from "@/lib/api";

export function Logo({ name, image, className = "size-14 text-[26px]" }: { name: string; image?: string | null; className?: string }) {
  const [broken, setBroken] = useState<string | null>(null);
  const url = image?.startsWith("data:") ? image : mediaUrl(image);
  return (
    <span className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white font-anthropic-serif text-slate-dark shadow-[0_1px_3px_rgba(60,30,10,0.25)] ${className}`}>
      {url && broken !== url ? (
        // eslint-disable-next-line @next/next/no-img-element -- uploaded by the user, on a host that is not configured
        <img src={url} alt="" className="size-full object-cover" onError={() => setBroken(url)} />
      ) : (
        name.trim().charAt(0).toUpperCase() || "?"
      )}
    </span>
  );
}

const DOTS: Record<string, string> = { Active: "bg-[#4c7a3a]", Closed: "bg-slate-medium" };

export function Status({ status }: { status?: string }) {
  const text = status || "Lead";
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 font-anthropic-sans text-[13px] font-medium text-slate-dark">
      <span aria-hidden className={`size-2 rounded-full ${DOTS[text] ?? "bg-[#b04a28]"}`} />
      {text}
    </span>
  );
}

/** An email address that is copied with one click. */
export function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Without access to the clipboard the address can still be read and selected.
    }
  };

  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${email}`}
      className={`flex min-h-10 max-w-full cursor-pointer items-center gap-2 text-left font-anthropic-sans text-[14px] text-slate-dark underline-offset-4 hover:underline ${className}`}
    >
      <span className="truncate">{email}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "done" : "copy"}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.12 }}
          className="shrink-0"
        >
          <Icon className="size-4" aria-hidden />
        </motion.span>
      </AnimatePresence>
      <span role="status" className="sr-only">{copied ? "Copied" : ""}</span>
    </button>
  );
}
