"use client";

import { motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const parts: Components = {
  p: ({ children }) => <p className="mb-3 whitespace-pre-line last:mb-0">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-slate-dark">{children}</strong>,
  ul: ({ children }) => <ul className="mb-3 list-disc space-y-1.5 pl-5 marker:text-clay-deep last:mb-0">{children}</ul>,
  ol: ({ children, start }) => (
    <ol start={start} className="mb-3 list-decimal space-y-2 pl-6 marker:font-medium marker:text-clay-deep last:mb-0">
      {children}
    </ol>
  ),
  h1: ({ children }) => <h3 className="mb-2 mt-4 text-[21px] leading-tight first:mt-0">{children}</h3>,
  h2: ({ children }) => <h3 className="mb-2 mt-4 text-[20px] leading-tight first:mt-0">{children}</h3>,
  h3: ({ children }) => <h3 className="mb-2 mt-4 text-[18px] leading-tight first:mt-0">{children}</h3>,
  hr: () => <hr className="my-4 border-stone" />,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="mb-3 overflow-x-auto last:mb-0">
      <table className="w-full border-collapse text-left text-[14px]">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b border-stone py-2 pr-4 font-medium">{children}</th>,
  td: ({ children }) => <td className="border-b border-stone/50 py-2 pr-4 align-top">{children}</td>,
};

export function Answer({ text, failed }: { text: string; failed?: boolean }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Without access to the clipboard the text can still be selected.
    }
  };
  const Icon = copied ? Check : Copy;

  return (
    <div className="min-w-0">
      <div
        className={`rounded-2xl rounded-tl-md px-5 py-4 font-anthropic-sans text-[16px] leading-relaxed break-words ${failed ? "bg-[#f8e1d8] text-[#8a2b14]" : "bg-white text-slate-dark shadow-[0_1px_3px_rgba(60,30,10,0.14)]"}`}
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={parts}>
          {text}
        </ReactMarkdown>
      </div>
      {!failed && (
        <button
          type="button"
          onClick={copy}
          className="mt-1 inline-flex min-h-10 cursor-pointer items-center gap-1.5 px-1 font-anthropic-sans text-[13px] text-slate-medium transition-colors hover:text-slate-dark"
        >
          <Icon className="size-3.5" aria-hidden />
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      )}
    </div>
  );
}

/** The two reels of a tape, turning while Smriti looks through the calls. */
export function Searching() {
  return (
    <div role="status" className="flex h-[58px] items-center gap-4 self-start rounded-2xl rounded-tl-md bg-white px-5 shadow-[0_1px_3px_rgba(60,30,10,0.14)]">
      <span aria-hidden className="flex h-8 w-[68px] items-center justify-between rounded-md bg-slate-dark px-2">
        {[0, 1].map((n) => (
          <motion.svg key={n} viewBox="-12 -12 24 24" className="size-[22px]" animate={{ rotate: 360 }} transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}>
            <circle r="11" fill="#d97757" />
            <circle r="7" fill="#f0eee6" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <rect key={a} x="-1" y="-7" width="2" height="3" fill="#141413" transform={`rotate(${a})`} />
            ))}
          </motion.svg>
        ))}
      </span>
      <span className="font-anthropic-sans text-[15px] text-slate-medium">Going through your calls</span>
    </div>
  );
}
