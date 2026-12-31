"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Eye, EyeOff, Search, TriangleAlert } from "lucide-react";
import { useId, useState, type ComponentProps, type ReactNode } from "react";

const button =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 font-anthropic-sans text-[14px] font-medium transition-[background-color,border-color,color,scale] duration-200 active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100";

export const darkButton = `${button} bg-slate-dark text-white hover:bg-black`;
export const lightButton = `${button} border border-stone bg-white text-slate-dark hover:border-slate-dark`;

export const inputClass =
  "min-h-12 w-full rounded-xl border border-stone bg-white px-4 font-anthropic-sans text-[15px] text-slate-dark outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-slate-medium/70 hover:border-cloud-dark focus:border-clay-deep focus:shadow-[0_0_0_4px_rgba(217,119,87,0.16)]";

export function PageHead({ title, note, children }: { title: ReactNode; note?: ReactNode; children?: ReactNode }) {
  return (
    <header className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
      <div className="min-w-0">
        <h1 className="text-5xl leading-none tracking-tight text-balance md:text-6xl">{title}</h1>
        <p className="mt-3 min-h-6 font-anthropic-sans text-[15px] text-slate-medium" aria-live="polite">
          {note}
        </p>
      </div>
      {children}
    </header>
  );
}

export function SearchField({ label, ...input }: { label: string } & ComponentProps<"input">) {
  return (
    <label className="flex min-h-11 w-full items-center gap-2.5 rounded-full border border-stone bg-white px-4 transition-colors focus-within:border-slate-dark sm:w-[300px]">
      <Search className="size-4 shrink-0 text-slate-medium" aria-hidden />
      <span className="sr-only">{label}</span>
      <input
        type="search"
        {...input}
        className="w-full bg-transparent font-anthropic-sans text-[15px] text-slate-dark outline-none placeholder:text-slate-medium/80"
      />
    </label>
  );
}

export function Labelled({ label, optional, htmlFor, children }: { label: string; optional?: boolean; htmlFor?: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={htmlFor} className="font-anthropic-sans text-[14px] font-medium text-slate-dark">
        {label}
        {optional && <span className="font-normal text-slate-medium"> (optional)</span>}
      </label>
      {children}
    </div>
  );
}

export function Field({ label, optional, ...input }: { label: string; optional?: boolean } & ComponentProps<"input">) {
  const own = useId();
  const id = input.id ?? own;
  return (
    <Labelled label={label} optional={optional} htmlFor={id}>
      <input {...input} id={id} className={inputClass} />
    </Labelled>
  );
}

export function PasswordField({ label, ...input }: { label: string } & ComponentProps<"input">) {
  const own = useId();
  const id = input.id ?? own;
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  return (
    <Labelled label={label} htmlFor={id}>
      <div className="relative">
        <input {...input} id={id} type={shown ? "text" : "password"} className={`${inputClass} pr-12`} />
        <button
          type="button"
          onClick={() => setShown(!shown)}
          aria-label={shown ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-center text-slate-medium transition-colors hover:text-slate-dark"
        >
          <Icon className="size-[18px]" aria-hidden />
        </button>
      </div>
    </Labelled>
  );
}

/** The answer to a form. It opens and closes without a jump. */
export function Notice({ kind, children }: { kind: "good" | "bad"; children?: ReactNode }) {
  const Icon = kind === "good" ? Check : TriangleAlert;
  return (
    <div role={kind === "good" ? "status" : "alert"}>
      <AnimatePresence initial={false}>
        {children && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            className="overflow-hidden"
          >
            <p
              className={`flex items-start gap-2.5 rounded-xl px-4 py-3 font-anthropic-sans text-[14px] leading-6 ${kind === "good" ? "bg-[#e6eee0] text-[#2f4a24]" : "bg-[#f8e1d8] text-[#8a2b14]"}`}
            >
              <Icon className="mt-1 size-4 shrink-0" aria-hidden />
              <span className="min-w-0 break-words">{children}</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** A page that could not load, or has nothing to show yet, and the way on. */
export function PageMessage({ alert, children, action }: { alert?: boolean; children: ReactNode; action?: ReactNode }) {
  return (
    <div role={alert ? "alert" : undefined} className="flex flex-col items-start gap-5 py-10">
      <p className="max-w-[56ch] font-anthropic-sans text-[16px] leading-relaxed text-slate-dark">{children}</p>
      {action}
    </div>
  );
}
