"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useSignedInName } from "@/lib/useVisitor";

/** Leads a visitor to the sign-up and a signed-in user to the dashboard. */
export function EntryLink({ className, children }: { className: string; children: ReactNode }) {
  return (
    <Link href={useSignedInName() === null ? "/register" : "/dashboard"} className={className}>
      {children}
    </Link>
  );
}

export function EntryLabel({ children }: { children: string }) {
  return useSignedInName() === null ? children : "Open dashboard";
}
