"use client";

import { motion } from "motion/react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { use, useCallback } from "react";
import { darkButton, PageMessage } from "@/components/app/ui";
import { FolderShell } from "@/components/dashboard/customers/Folder";
import { CopyEmail, Logo, Status } from "@/components/dashboard/customers/parts";
import { bareAddress, webAddress, type Customer } from "@/components/dashboard/customers/types";
import { TapeShelf, TapeShelfSkeleton } from "@/components/dashboard/meetings/TapeShelf";
import type { Meeting } from "@/components/dashboard/meetings/types";
import { api } from "@/lib/api";
import { useLoad } from "@/lib/useLoad";

/** The calls of one customer come without the customer, and with `id` for the meeting. */
type CustomerCall = Omit<Meeting, "meeting_id" | "customer"> & { id: number; meeting_id?: number };

export default function CustomerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const load = useCallback(async () => {
    const [calls, customers] = await Promise.all([
      api<CustomerCall[]>(`/analyse/customer/${id}`),
      api<Customer[]>("/customers/list"),
    ]);
    const customer = customers.find((c) => c.id === Number(id));
    if (!customer) throw new Error("This customer is not in your list.");
    const meetings: Meeting[] = calls.map((m) => ({ ...m, meeting_id: m.meeting_id ?? m.id, customer }));
    return { customer, meetings };
  }, [id]);
  const { data, loading, error, retry } = useLoad(load);

  return (
    <div className="mx-auto w-full max-w-[1120px] pb-20 pt-2">
      <Link
        href="/dashboard/customers"
        className="group mb-6 inline-flex min-h-11 items-center gap-2 font-anthropic-sans text-[14px] font-medium text-slate-medium transition-colors hover:text-slate-dark"
      >
        <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden />
        All customers
      </Link>

      {loading && (
        <>
          <div className="mb-14 h-[210px] rounded-2xl bg-stone/40 motion-safe:animate-pulse" />
          <TapeShelfSkeleton rows={4} />
        </>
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

      {data && !error && !loading && (
        <>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            className="mb-14"
          >
            <FolderShell tone={data.customer.id} tab={<Status status={data.customer.status} />}>
              <div className="flex flex-col gap-6 p-1 sm:p-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
                  <Logo name={data.customer.customer_name} image={data.customer.customer_image} className="size-20 text-[38px]" />
                  <div className="min-w-0">
                    <h1 className="text-[40px] leading-[1.05] tracking-tight break-words md:text-[56px]">{data.customer.customer_name}</h1>
                    <p className="mt-2 font-anthropic-sans text-[15px] text-slate-dark">
                      {[data.customer.industry, `${data.meetings.length} ${data.meetings.length === 1 ? "call" : "calls"} on tape`]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  </div>
                </div>
                <div className="flex min-w-0 flex-col items-start lg:shrink-0">
                  {data.customer.email && <CopyEmail email={data.customer.email} />}
                  {data.customer.website && (
                    <a
                      href={webAddress(data.customer.website)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-10 max-w-full items-center gap-2 font-anthropic-sans text-[14px] text-slate-dark underline-offset-4 hover:underline"
                    >
                      <span className="truncate">{bareAddress(data.customer.website)}</span>
                      <ExternalLink className="size-4 shrink-0" aria-hidden />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
            </FolderShell>
          </motion.div>

          {data.meetings.length === 0 ? (
            <PageMessage
              action={
                <Link href="/dashboard" className={darkButton}>
                  Go to dashboard
                </Link>
              }
            >
              This folder is still empty. Add a transcript or a recording from the dashboard, and the call will be kept here.
            </PageMessage>
          ) : (
            <TapeShelf meetings={data.meetings} />
          )}
        </>
      )}
    </div>
  );
}
