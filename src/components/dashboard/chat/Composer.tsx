"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { inputClass, Labelled } from "@/components/app/ui";

export type Filters = { customerId: string; day: string; from: string; to: string };
export const NO_FILTERS: Filters = { customerId: "", day: "", from: "", to: "" };

function describe(f: Filters, customers: { id: number; customer_name: string }[]) {
  const name = customers.find((c) => String(c.id) === f.customerId)?.customer_name;
  const when = f.day ? `on ${f.day}` : [f.from && `from ${f.from}`, f.to && `to ${f.to}`].filter(Boolean).join(" ");
  return [name, when].filter(Boolean).join(", ");
}

export function Composer({
  text,
  onText,
  onSend,
  sending,
  filters,
  onFilters,
  customers,
}: {
  text: string;
  onText: (text: string) => void;
  onSend: () => void;
  sending: boolean;
  filters: Filters;
  onFilters: (filters: Filters) => void;
  customers: { id: number; customer_name: string }[];
}) {
  const [open, setOpen] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const active = describe(filters, customers);

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  const set = (change: Partial<Filters>) => onFilters({ ...filters, ...change });

  return (
    <div className="mx-auto w-full max-w-[1240px]">
      <div className="rounded-3xl border border-stone bg-white shadow-[0_10px_34px_-18px_rgba(60,30,10,0.4)] transition-[border-color,box-shadow] duration-200 focus-within:border-cloud-dark focus-within:shadow-[0_14px_40px_-16px_rgba(60,30,10,0.5)]">
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="chat-filters"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 gap-4 border-b border-stone/60 p-5 sm:grid-cols-2">
                <Labelled label="Customer" htmlFor="filter-customer">
                  <select id="filter-customer" value={filters.customerId} onChange={(e) => set({ customerId: e.target.value })} className={inputClass}>
                    <option value="">All customers</option>
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.customer_name}
                      </option>
                    ))}
                  </select>
                </Labelled>
                <Labelled label="On one day" htmlFor="filter-day">
                  <input id="filter-day" type="date" value={filters.day} onChange={(e) => set({ day: e.target.value, from: "", to: "" })} className={inputClass} />
                </Labelled>
                <Labelled label="From" htmlFor="filter-from">
                  <input id="filter-from" type="date" value={filters.from} max={filters.to || undefined} onChange={(e) => set({ from: e.target.value, day: "" })} className={inputClass} />
                </Labelled>
                <Labelled label="To" htmlFor="filter-to">
                  <input id="filter-to" type="date" value={filters.to} min={filters.from || undefined} onChange={(e) => set({ to: e.target.value, day: "" })} className={inputClass} />
                </Labelled>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="flex items-end gap-1 p-2">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="chat-filters"
            aria-label="Narrow the search"
            className={`flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,scale] active:scale-[0.96] ${open || active ? "bg-oat-warm text-slate-dark" : "text-slate-medium hover:bg-ivory-medium"}`}
          >
            <SlidersHorizontal className="size-[18px]" aria-hidden />
          </button>
          <textarea
            ref={area}
            rows={1}
            aria-label="Your question"
            placeholder="Ask about your calls"
            value={text}
            onChange={(e) => onText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                onSend();
              }
            }}
            data-lenis-prevent
            className="max-h-[160px] min-h-11 flex-1 resize-none bg-transparent px-2 py-2.5 font-anthropic-sans text-[16px] leading-6 text-slate-dark outline-none placeholder:text-slate-medium/80"
          />
          <button
            type="button"
            onClick={onSend}
            disabled={!text.trim() || sending}
            aria-label="Send"
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-clay-deep text-white transition-[background-color,scale] hover:bg-[#a94e2f] active:scale-[0.96] disabled:cursor-default disabled:bg-stone/60 disabled:text-slate-medium"
          >
            <ArrowUp className="size-5" aria-hidden />
          </button>
        </div>
      </div>
      {active && !open && (
        <button
          type="button"
          onClick={() => onFilters(NO_FILTERS)}
          className="mt-2 inline-flex min-h-10 max-w-full cursor-pointer items-center gap-2 rounded-full bg-oat-warm px-4 font-anthropic-sans text-[13px] font-medium text-slate-dark"
        >
          <span className="truncate">Only {active}</span>
          <X className="size-3.5 shrink-0" aria-hidden />
          <span className="sr-only">(remove)</span>
        </button>
      )}
    </div>
  );
}
