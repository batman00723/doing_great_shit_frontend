"use client";

import { useMemo, useState } from "react";
import { TapePreview } from "./TapePreview";
import { TapeSpine } from "./TapeSpine";
import { groupByMonth, type Meeting } from "./types";

/** Tapes stacked by month, with the chosen one beside them on large screens. */
export function TapeShelf({ meetings }: { meetings: Meeting[] }) {
  const [activeId, setActiveId] = useState<number | null>(null);
  const groups = useMemo(() => groupByMonth(meetings), [meetings]);
  const active = meetings.find((m) => m.meeting_id === activeId) ?? meetings[0];
  if (!active) return null;

  return (
    <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div className="flex min-w-0 flex-col gap-10">
        {groups.map((group) => (
          <section key={group.month} aria-label={group.month}>
            <h2 className="mb-3 text-[20px]">{group.month}</h2>
            <ul className="flex flex-col gap-[3px]">
              {group.meetings.map((m, i) => (
                <TapeSpine
                  key={m.meeting_id}
                  meeting={m}
                  index={i}
                  active={m.meeting_id === active.meeting_id}
                  onPick={() => setActiveId(m.meeting_id)}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
      <aside className="sticky top-[81px] hidden lg:block" aria-label="Selected meeting">
        <TapePreview meeting={active} />
      </aside>
    </div>
  );
}

export function TapeShelfSkeleton({ rows = 7 }: { rows?: number }) {
  return (
    <div role="status" className="flex max-w-[600px] flex-col gap-1">
      <span className="sr-only">Loading meetings</span>
      {Array.from({ length: rows }, (_, i) => (
        <span
          key={i}
          style={{ animationDelay: `${i * 90}ms` }}
          className="h-[72px] rounded-[5px] bg-stone/40 motion-safe:animate-pulse"
        />
      ))}
    </div>
  );
}
