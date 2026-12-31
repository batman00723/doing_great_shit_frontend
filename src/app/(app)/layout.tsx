"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { CassetteTape, Folder, House, LogOut, MessageCircle, PanelLeft, Users } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { firstName, isAdmin, UserContext, type User } from "@/components/app/UserContext";
import { api, ApiError, errorText } from "@/lib/api";
import { accessToken, clearTokens, keepName } from "@/lib/session";

const NAV = [
  { label: "Dashboard", href: "/dashboard", Icon: House },
  { label: "Customers", href: "/dashboard/customers", Icon: Folder },
  { label: "Meetings", href: "/dashboard/meetings", Icon: CassetteTape },
  { label: "Chat", href: "/dashboard/chat", Icon: MessageCircle },
  { label: "Team", href: "/admin/dashboard", Icon: Users, admin: true },
];

const spring = { type: "spring", stiffness: 420, damping: 36 } as const;

function isActive(href: string, pathname: string) {
  if (href === "/dashboard") return pathname === href;
  // A single meeting lives under /dashboard/meeting, its list under /dashboard/meetings.
  return pathname.startsWith(href) || (href === "/dashboard/meetings" && pathname.startsWith("/dashboard/meeting/"));
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [problem, setProblem] = useState("");
  const [wide, setWide] = useState(false);

  useEffect(() => {
    if (!accessToken()) {
      router.push("/login");
      return;
    }
    const show = (me: User) => {
      setUser(me);
      keepName(firstName(me));
    };
    api<User>("/auth/me").then(show, (e) => {
      if (e instanceof ApiError && (e.status === 401 || e.status === 403)) {
        clearTokens();
        router.push("/login");
      } else setProblem(errorText(e));
    });
  }, [router]);

  const signOut = () => {
    clearTokens();
    router.push("/login");
  };

  const links = NAV.filter((link) => !link.admin || isAdmin(user));
  const initial = user?.salesperson_name.charAt(0).toUpperCase();

  return (
    <UserContext value={user}>
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-screen items-start bg-ivory-light text-slate-dark">
          <motion.aside
            initial={false}
            animate={{ width: wide ? 216 : 104 }}
            transition={spring}
            className="sticky top-0 hidden h-screen shrink-0 flex-col justify-between overflow-hidden border-r border-stone/60 px-3 pb-5 md:flex"
          >
            <div>
              <div className={`flex h-[49px] items-center ${wide ? "justify-between pl-3" : "justify-center"}`}>
                {wide && (
                  <Link href="/" className="font-anthropic-sans text-[13px] font-bold uppercase tracking-[0.2em]">
                    Smriti
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => setWide(!wide)}
                  aria-expanded={wide}
                  aria-label={wide ? "Make the menu narrow" : "Make the menu wide"}
                  className="flex size-11 cursor-pointer items-center justify-center rounded-xl text-slate-medium transition-colors hover:bg-ivory-medium hover:text-slate-dark"
                >
                  <PanelLeft className="size-5" aria-hidden />
                </button>
              </div>
              <nav aria-label="Main" className="mt-5 flex flex-col gap-1.5">
                {links.map(({ label, href, Icon }) => {
                  const active = isActive(href, pathname);
                  return (
                    <Link
                      key={href}
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex items-center rounded-2xl font-anthropic-sans transition-colors ${wide ? "h-12 gap-3 px-4 text-[14px]" : "h-[62px] flex-col justify-center gap-1 text-[12px]"} ${active ? "font-medium text-slate-dark" : "text-slate-medium hover:text-slate-dark"}`}
                    >
                      {active && (
                        <motion.span layoutId="nav-active" transition={spring} className="absolute inset-0 rounded-2xl bg-oat-warm/70" />
                      )}
                      <Icon className="relative size-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden />
                      <span className="relative whitespace-nowrap">{label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={signOut}
              className={`flex cursor-pointer items-center rounded-2xl font-anthropic-sans text-slate-medium transition-colors hover:bg-ivory-medium hover:text-slate-dark ${wide ? "h-12 gap-3 px-4 text-[14px]" : "h-[62px] flex-col justify-center gap-1 text-[12px]"}`}
            >
              <LogOut className="size-5 shrink-0" aria-hidden />
              <span className="whitespace-nowrap">Sign out</span>
            </button>
          </motion.aside>

          <div className="flex min-w-0 flex-1 flex-col">
            <header className="sticky top-0 z-40 flex h-[49px] items-center justify-between gap-4 border-b border-stone/60 bg-ivory-light/90 px-4 font-anthropic-sans backdrop-blur-md md:px-8">
              <Link href="/" className="text-[13px] font-bold uppercase tracking-[0.2em] md:hidden">
                Smriti
              </Link>
              <span className="hidden truncate text-[14px] text-slate-medium md:block">{user?.organisation}</span>
              <div className="flex min-w-0 items-center gap-1">
                <AnimatePresence>
                  {user && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-w-0 items-center gap-2.5 text-[14px] font-medium">
                      <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-slate-dark text-[13px] text-white">
                        {initial}
                      </span>
                      <span className="truncate">{user.salesperson_name}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
                <button
                  type="button"
                  onClick={signOut}
                  aria-label="Sign out"
                  className="-mr-2 flex size-11 shrink-0 cursor-pointer items-center justify-center text-slate-medium md:hidden"
                >
                  <LogOut className="size-[18px]" aria-hidden />
                </button>
              </div>
            </header>

            {problem && (
              <p role="alert" className="border-b border-stone/60 bg-[#f8e1d8] px-4 py-3 font-anthropic-sans text-[14px] text-[#8a2b14] md:px-8">
                Your account could not be loaded. {problem}
              </p>
            )}

            <motion.main
              key={pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex-1 p-4 pb-24 md:p-8"
            >
              {children}
            </motion.main>
          </div>

          <nav
            aria-label="Main"
            className="fixed inset-x-0 bottom-0 z-40 flex h-[calc(64px+env(safe-area-inset-bottom))] border-t border-stone/60 bg-ivory-light/95 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
          >
            {links.map(({ label, href, Icon }) => {
              const active = isActive(href, pathname);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 font-anthropic-sans text-[12px] transition-transform active:scale-[0.96] ${active ? "font-medium text-slate-dark" : "text-slate-medium"}`}
                >
                  {active && (
                    <motion.span layoutId="tab-active" transition={spring} className="absolute top-1.5 h-7 w-12 rounded-full bg-oat-warm" />
                  )}
                  <Icon className="relative size-5" aria-hidden />
                  <span className="relative">{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </MotionConfig>
    </UserContext>
  );
}
