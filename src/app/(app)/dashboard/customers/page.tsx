"use client";

import { motion } from "motion/react";
import { ChevronRight, LayoutGrid, List, Plus } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { darkButton, lightButton, PageHead, PageMessage, SearchField } from "@/components/app/ui";
import { CustomerFolder } from "@/components/dashboard/customers/Folder";
import { CopyEmail, Logo, Status } from "@/components/dashboard/customers/parts";
import { bareAddress, folderFor, webAddress, type Customer } from "@/components/dashboard/customers/types";
import { api } from "@/lib/api";
import { useLoad } from "@/lib/useLoad";

const loadCustomers = () => api<Customer[]>("/customers/list");

const VIEWS = [
  { id: "folders", label: "Show folders", Icon: LayoutGrid },
  { id: "list", label: "Show a list", Icon: List },
] as const;

export default function CustomersPage() {
  const { data, loading, error, retry } = useLoad(loadCustomers);
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"folders" | "list">("folders");
  const q = query.trim();

  const found = useMemo(() => {
    const word = q.toLowerCase();
    return (data ?? []).filter((c) =>
      [c.customer_name, c.industry, c.email, c.website].some((v) => v?.toLowerCase().includes(word)),
    );
  }, [data, q]);

  const total = data?.length ?? 0;
  const ready = !loading && !error;

  return (
    <div className="mx-auto w-full max-w-[1120px] pb-20 pt-4">
      <PageHead
        title="Customers"
        note={ready && total > 0 && (q ? `${found.length} of ${total} found` : `${total} ${total === 1 ? "folder" : "folders"}`)}
      >
        <Link href="/dashboard#new-customer" className={`${darkButton} self-start sm:self-auto`}>
          <Plus className="size-4" aria-hidden />
          New customer
        </Link>
      </PageHead>

      {total > 0 && (
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <SearchField
            label="Search customers"
            placeholder="Search by name, industry, email"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="flex rounded-full border border-stone bg-white p-1">
            {VIEWS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-label={label}
                aria-pressed={view === id}
                onClick={() => setView(id)}
                className="relative flex h-10 w-12 cursor-pointer items-center justify-center text-slate-dark"
              >
                {view === id && (
                  <motion.span
                    layoutId="customer-view"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-oat-warm"
                  />
                )}
                <Icon className="relative size-[18px]" aria-hidden />
              </button>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div role="status" className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          <span className="sr-only">Loading customers</span>
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} style={{ animationDelay: `${i * 90}ms` }} className="h-[230px] rounded-2xl bg-stone/40 motion-safe:animate-pulse" />
          ))}
        </div>
      )}

      {!loading && error && (
        <PageMessage
          alert
          action={
            <button type="button" onClick={retry} className={darkButton}>
              Try again
            </button>
          }
        >
          {error}
        </PageMessage>
      )}

      {ready && found.length === 0 && (
        <PageMessage
          action={
            q ? (
              <button type="button" onClick={() => setQuery("")} className={darkButton}>
                Clear search
              </button>
            ) : (
              <Link href="/dashboard#new-customer" className={lightButton}>
                Add your first customer
              </Link>
            )
          }
        >
          {q ? `No customer matches "${q}".` : "No folders yet. Add a customer, and all calls with them are kept together here."}
        </PageMessage>
      )}

      {ready && found.length > 0 && view === "folders" && (
        <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {found.map((c, i) => (
            <CustomerFolder key={c.id} customer={c} index={i} />
          ))}
        </ul>
      )}

      {ready && found.length > 0 && view === "list" && (
        <ul className="overflow-hidden rounded-2xl border border-stone/70 bg-white">
          {found.map((c, i) => (
            <motion.li
              key={c.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30, delay: Math.min(i, 9) * 0.03 }}
              className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 border-b border-stone/50 py-3 pl-6 pr-4 transition-colors last:border-b-0 hover:bg-ivory-light md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.3fr)_minmax(0,1fr)_84px_20px]"
            >
              <span aria-hidden className={`absolute inset-y-0 left-0 w-2 ${folderFor(c.id).back}`} />
              <div className="flex min-w-0 items-center gap-4">
                <Logo name={c.customer_name} image={c.customer_image} className="size-11 text-[20px]" />
                <div className="min-w-0">
                  <Link
                    href={`/dashboard/customers/${c.id}`}
                    className="block truncate font-anthropic-sans text-[15px] font-medium text-slate-dark after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-clay-deep"
                  >
                    {c.customer_name}
                  </Link>
                  <p className="truncate font-anthropic-sans text-[13px] text-slate-medium">{c.industry || "No industry"}</p>
                </div>
              </div>
              <div className="hidden min-w-0 md:block">{c.email && <CopyEmail email={c.email} className="relative z-10" />}</div>
              <div className="hidden min-w-0 md:block">
                {c.website && (
                  <a
                    href={webAddress(c.website)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex min-h-10 max-w-full items-center font-anthropic-sans text-[14px] text-slate-dark underline-offset-4 hover:underline"
                  >
                    <span className="truncate">{bareAddress(c.website)}</span>
                  </a>
                )}
              </div>
              <Status status={c.status} />
              <ChevronRight aria-hidden className="hidden size-5 text-slate-medium transition-transform duration-200 group-hover:translate-x-1 md:block" />
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}
