"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { darkButton, PageHead, PageMessage, SearchField } from "@/components/app/ui";
import { TapeShelf, TapeShelfSkeleton } from "@/components/dashboard/meetings/TapeShelf";
import { titleOf, type Meeting } from "@/components/dashboard/meetings/types";
import { api } from "@/lib/api";
import { useLoad } from "@/lib/useLoad";

const loadMeetings = () => api<Meeting[]>("/analyse/meetings");

export default function AllMeetingsPage() {
  const { data, loading, error, retry } = useLoad(loadMeetings);
  const [query, setQuery] = useState("");
  const q = query.trim();

  const found = useMemo(() => {
    const word = q.toLowerCase();
    return (data ?? []).filter(
      (m) => titleOf(m).toLowerCase().includes(word) || m.customer.customer_name.toLowerCase().includes(word),
    );
  }, [data, q]);

  const total = data?.length ?? 0;
  const ready = !loading && !error;

  return (
    <div className="mx-auto w-full max-w-[1120px] pb-20 pt-4">
      <PageHead
        title="Meetings"
        note={ready && total > 0 && (q ? `${found.length} of ${total} found` : `${total} ${total === 1 ? "call" : "calls"} on tape`)}
      >
        {total > 0 && (
          <SearchField
            label="Search meetings"
            placeholder="Search by title or customer"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        )}
      </PageHead>

      {loading && <TapeShelfSkeleton />}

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
              <Link href="/dashboard" className={darkButton}>
                Go to dashboard
              </Link>
            )
          }
        >
          {q ? `No meeting matches "${q}".` : "No calls on tape yet. Add one from the dashboard and it will show up here."}
        </PageMessage>
      )}

      {ready && <TapeShelf meetings={found} />}
    </div>
  );
}
