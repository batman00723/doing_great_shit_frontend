"use client";

import { useSyncExternalStore } from "react";
import { hasSession } from "./session";

const subscribe = (changed: () => void) => {
  window.addEventListener("storage", changed);
  return () => window.removeEventListener("storage", changed);
};
const read = () => (hasSession() ? (localStorage.getItem("first_name") ?? "") : null);

/** On public pages: null for a visitor, the first name (may be empty) for somebody who is signed in. */
export const useSignedInName = () => useSyncExternalStore(subscribe, read, () => null);
