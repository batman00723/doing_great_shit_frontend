"use client";

import { createContext, useContext } from "react";

export interface User {
  user_id: number;
  salesperson_name: string;
  email: string;
  role: string;
  organisation: string;
  organisation_id: number;
}

/** The signed-in user, loaded once by the app shell. Null while it loads. */
export const UserContext = createContext<User | null>(null);

export const useUser = () => useContext(UserContext);

export const isAdmin = (user: User | null) => user?.role.toLowerCase() === "admin";

export const firstName = (user: User | null) => user?.salesperson_name.split(" ")[0] ?? "";

export function greeting() {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}
