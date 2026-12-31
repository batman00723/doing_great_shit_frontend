"use client";

import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { firstName, greeting, useUser } from "@/components/app/UserContext";
import { darkButton, PageHead, PageMessage } from "@/components/app/ui";
import type { Customer } from "@/components/dashboard/customers/types";
import { AskBar } from "@/components/dashboard/home/AskBar";
import { CallsTile, CustomersTile } from "@/components/dashboard/home/CountTiles";
import { NewCustomer } from "@/components/dashboard/home/NewCustomer";
import { NewMeeting } from "@/components/dashboard/home/NewMeeting";
import { TapeShelfSkeleton } from "@/components/dashboard/meetings/TapeShelf";
import { TapeSpine } from "@/components/dashboard/meetings/TapeSpine";
import type { Meeting } from "@/components/dashboard/meetings/types";
import { api } from "@/lib/api";
import { useLoad } from "@/lib/useLoad";

const loadDesk = async () => {
  const [customers, meetings] = await Promise.all([
    api<Customer[]>("/customers/list"),
    api<Meeting[]>("/analyse/meetings"),
  ]);
  return { customers, meetings };
};

export default function DashboardPage() {
  const user = useUser();
  const { data, loading, error, reload, retry } = useLoad(loadDesk);
  const [adding, setAdding] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const latest = data?.meetings.slice(0, 5) ?? [];
  const lastCustomer = Math.max(0, ...(data?.customers.map((c) => c.id) ?? []));

  // The form is further down, and the page above it grows while it loads.
  useEffect(() => {
    if (!loading && window.location.hash === "#new-customer") {
      document.getElementById("new-customer")?.scrollIntoView();
    }
  }, [loading]);

  return (
    <div className="mx-auto w-full max-w-[1120px] pb-12 pt-4">
      <PageHead title={user ? `${greeting()}, ${firstName(user)}` : "Your desk"} note={user && new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}>
        <button type="button" onClick={() => setAdding(true)} className={`${darkButton} min-h-12 shrink-0 self-start sm:self-auto`}>
          <Plus className="size-4" aria-hidden />
          Add a meeting
        </button>
      </PageHead>

      <AskBar />

      {!loading && error ? (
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
      ) : (
        <div className="my-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <section aria-labelledby="latest-title" className="min-w-0">
            <div className="mb-3 flex items-center justify-between">
              <h2 id="latest-title" className="text-[24px]">
                Latest calls
              </h2>
              {latest.length > 0 && (
                <Link
                  href="/dashboard/meetings"
                  className="group inline-flex min-h-11 items-center gap-2 font-anthropic-sans text-[14px] font-medium text-slate-medium transition-colors hover:text-slate-dark"
                >
                  All meetings
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                </Link>
              )}
            </div>
            {!data && <TapeShelfSkeleton rows={5} />}
            {data && latest.length === 0 && (
              <p className="max-w-[46ch] py-4 font-anthropic-sans text-[15px] leading-relaxed text-slate-medium">
                Nothing on tape yet. Add a meeting, and its report will be the first one here.
              </p>
            )}
            <ul className="flex flex-col gap-[3px]" onPointerLeave={() => setPicked(null)}>
              {latest.map((m, i) => (
                <TapeSpine key={m.meeting_id} meeting={m} index={i} active={picked === m.meeting_id} onPick={() => setPicked(m.meeting_id)} />
              ))}
            </ul>
          </section>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:pt-14">
            {data ? (
              <>
                <CallsTile meetings={data.meetings} />
                <CustomersTile customers={data.customers} />
              </>
            ) : (
              [0, 1].map((n) => <div key={n} className="h-[172px] rounded-3xl bg-stone/40 motion-safe:animate-pulse" />)
            )}
          </div>
        </div>
      )}

      <NewCustomer tone={lastCustomer + 1} onAdded={reload} />

      {adding && <NewMeeting customers={data?.customers ?? []} onClose={() => setAdding(false)} onAdded={reload} />}
    </div>
  );
}
