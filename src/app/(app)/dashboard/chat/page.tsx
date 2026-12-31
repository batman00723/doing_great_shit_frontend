"use client";

import { AnimatePresence, motion } from "motion/react";
import { PanelLeft, Plus, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { firstName, greeting, useUser } from "@/components/app/UserContext";
import { lightButton } from "@/components/app/ui";
import { Answer, Searching } from "@/components/dashboard/chat/Answer";
import { Composer, NO_FILTERS } from "@/components/dashboard/chat/Composer";
import type { Customer } from "@/components/dashboard/customers/types";
import { formatDate } from "@/components/dashboard/meetings/types";
import { api, errorText } from "@/lib/api";

type Session = { id: string; title: string; created_at: string };
type Turn = { id: number; query: string; answer: string; created_at: string };
type Bubble = { role: "user" | "ai"; text: string; at?: string; state?: "pending" | "failed" };

const IDEAS = [
  { text: "What did I promise my customers this week?", tone: "bg-[#f2c7b1] -rotate-1" },
  { text: "Who raised a concern about pricing?", tone: "bg-manilla rotate-1" },
  { text: "Which open questions still need an answer?", tone: "bg-oat-warm -rotate-[0.5deg]" },
];

const timeOf = (iso?: string) => {
  const date = iso ? new Date(iso) : null;
  if (!date || Number.isNaN(date.getTime())) return "";
  const today = date.toDateString() === new Date().toDateString();
  return date.toLocaleString("en-US", { hour: "numeric", minute: "2-digit", ...(today ? {} : { month: "short", day: "numeric" }) });
};

export default function ChatPage() {
  const user = useUser();
  const [sessions, setSessions] = useState<Session[] | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [session, setSession] = useState<string | null>(null);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [opening, setOpening] = useState(false);
  const [filters, setFilters] = useState(NO_FILTERS);
  const [drawer, setDrawer] = useState(false);
  const [folded, setFolded] = useState(false);
  const thread = useRef<HTMLDivElement>(null);
  // An answer that arrives after the user has moved to another talk is dropped.
  const talk = useRef(0);

  const send = async (question = text.trim()) => {
    if (!question || sending || opening) return;
    const mine = talk.current;
    setText("");
    setSending(true);
    setBubbles((b) => [...b, { role: "user", text: question, at: new Date().toISOString() }, { role: "ai", text: "", state: "pending" }]);
    let answer: Bubble;
    let started: string | undefined;
    try {
      const res = await api<{ answer?: string; session_id?: string }>("/chat/ask", {
        json: {
          query: question,
          session_id: session,
          customer_id: filters.customerId ? Number(filters.customerId) : null,
          specific_date: filters.day || null,
          start_date: filters.from || null,
          end_date: filters.to || null,
        },
      });
      // The backend reports a failed answer with a normal status and no answer.
      if (!res.answer) throw new Error("Smriti could not answer this time. Please ask again.");
      answer = { role: "ai", text: res.answer, at: new Date().toISOString() };
      started = session ? undefined : res.session_id;
    } catch (e) {
      answer = { role: "ai", text: errorText(e), state: "failed" };
    }
    if (started) {
      const created = { id: started, title: question.slice(0, 60), created_at: new Date().toISOString() };
      setSessions((list) => [created, ...(list ?? [])]);
    }
    if (mine === talk.current) {
      if (started) setSession(started);
      setBubbles((b) => [...b.slice(0, -1), answer]);
      setSending(false);
    }
  };

  const asked = useRef(false);
  useEffect(() => {
    api<Session[]>("/chat/sessions").then(setSessions, () => setSessions([]));
    api<Customer[]>("/customers/list").then(setCustomers, () => {});
    // A question from the dashboard comes in the address and is asked once.
    const question = new URLSearchParams(window.location.search).get("q")?.trim();
    if (question && !asked.current) {
      asked.current = true;
      window.history.replaceState(null, "", window.location.pathname);
      queueMicrotask(() => send(question));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once, when the page opens
  }, []);

  useEffect(() => {
    const el = thread.current;
    if (el && bubbles.length) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [bubbles]);

  const leave = () => {
    talk.current += 1;
    setSending(false);
    setDrawer(false);
    setBubbles([]);
  };
  const startNew = () => {
    leave();
    setOpening(false);
    setSession(null);
    setText("");
  };
  const open = async (id: string) => {
    leave();
    const mine = talk.current;
    setSession(id);
    setOpening(true);
    let loaded: Bubble[];
    try {
      const turns = await api<Turn[]>(`/chat/history/${id}`);
      loaded = turns.flatMap((t): Bubble[] => [
        { role: "user", text: t.query, at: t.created_at },
        { role: "ai", text: t.answer, at: t.created_at },
      ]);
    } catch (e) {
      loaded = [{ role: "ai", text: errorText(e), state: "failed" }];
    }
    if (mine !== talk.current) return;
    setBubbles(loaded);
    setOpening(false);
  };

  return (
    <div className="relative -m-4 -mb-24 flex h-[calc(100svh-113px)] overflow-hidden md:-m-8 md:h-[calc(100svh-49px)]">
      {drawer && (
        <button type="button" aria-label="Close conversations" onClick={() => setDrawer(false)} className="absolute inset-0 z-20 bg-slate-dark/35 lg:hidden" />
      )}
      <aside
        aria-label="Conversations"
        className={`absolute inset-y-0 left-0 z-30 flex w-[300px] max-w-[85%] shrink-0 flex-col overflow-hidden border-r border-stone/60 bg-ivory-medium transition-[transform,visibility,margin] duration-300 ease-out lg:relative lg:translate-x-0 ${drawer ? "translate-x-0" : "invisible -translate-x-full"} ${folded ? "lg:invisible lg:-ml-[300px]" : "lg:visible"}`}
      >
        <div className="flex items-center justify-between px-5 pt-4">
          <h2 className="text-[22px]">Conversations</h2>
          <button type="button" onClick={() => setDrawer(false)} aria-label="Close conversations" className="-mr-2 flex size-11 cursor-pointer items-center justify-center lg:hidden">
            <X className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => setFolded(true)} aria-label="Hide conversations" className="-mr-2 hidden size-11 cursor-pointer items-center justify-center text-slate-medium hover:text-slate-dark lg:flex">
            <PanelLeft className="size-[18px]" aria-hidden />
          </button>
        </div>
        <div className="px-4 pb-4 pt-3">
          <button type="button" onClick={startNew} className={`${lightButton} w-full`}>
            <Plus className="size-4" aria-hidden />
            New conversation
          </button>
        </div>
        <ul className="flex-1 overflow-y-auto px-3 pb-5" data-lenis-prevent>
          {sessions?.length === 0 && <li className="px-3 py-2 font-anthropic-sans text-[14px] text-slate-medium">Nothing here yet.</li>}
          {sessions?.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => open(s.id)}
                aria-current={session === s.id || undefined}
                className="relative flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 text-left font-anthropic-sans text-[14px] text-slate-dark transition-colors hover:bg-white/60"
              >
                {session === s.id && (
                  <motion.span layoutId="chat-active" transition={{ type: "spring", stiffness: 420, damping: 36 }} className="absolute inset-0 rounded-xl bg-white shadow-[0_1px_4px_rgba(60,30,10,0.16)]" />
                )}
                <span className="relative truncate">{s.title || "Untitled"}</span>
                <span className="relative shrink-0 text-[13px] text-slate-medium">{formatDate(s.created_at, { month: "short", day: "numeric" })}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <section aria-label="Chat" className="relative flex min-w-0 flex-1 flex-col">
        <button
          type="button"
          onClick={() => setDrawer(true)}
          aria-label="Show conversations"
          className="absolute left-3 top-3 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border border-stone bg-white text-slate-dark lg:hidden"
        >
          <PanelLeft className="size-[18px]" aria-hidden />
        </button>
        {folded && (
          <button
            type="button"
            onClick={() => setFolded(false)}
            aria-label="Show conversations"
            className="absolute left-4 top-4 z-10 hidden size-11 cursor-pointer items-center justify-center rounded-full border border-stone bg-white text-slate-dark lg:flex"
          >
            <PanelLeft className="size-[18px]" aria-hidden />
          </button>
        )}

        <div ref={thread} data-lenis-prevent className="flex flex-1 flex-col overflow-y-auto px-4 pb-6 pt-16 sm:px-8">
          {bubbles.length === 0 && opening && (
            <div role="status" className="m-auto">
              <Searching />
            </div>
          )}
          {bubbles.length === 0 && !opening && (
            <div className="m-auto w-full max-w-[1240px]">
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 26 }}
                className="text-[36px] leading-[1.08] tracking-tight text-balance sm:text-[52px] xl:text-[68px]"
              >
                {greeting()}
                {user && `, ${firstName(user)}`}.
                <br />
                <span className="text-clay-deep">What do you need to remember?</span>
              </motion.h1>
              <ul className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3 xl:mt-12 xl:gap-6">
                {IDEAS.map((idea, i) => (
                  <motion.li
                    key={idea.text}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.1 + i * 0.07 }}
                  >
                    <button
                      type="button"
                      onClick={() => send(idea.text)}
                      style={{ fontFamily: "var(--font-caveat), cursive" }}
                      className={`flex min-h-[72px] w-full cursor-pointer items-start rounded-[4px] p-4 text-left text-[22px] leading-[1.15] text-slate-dark shadow-[0_8px_18px_-10px_rgba(60,30,10,0.55)] transition-[rotate,scale] duration-200 active:scale-[0.96] sm:min-h-[132px] xl:min-h-[168px] xl:p-6 xl:text-[27px] ${idea.tone}`}
                    >
                      {idea.text}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>
          )}
          {bubbles.length > 0 && (
            <ol className="mx-auto flex w-full max-w-[1240px] flex-col gap-7" aria-live="polite">
              <AnimatePresence initial={false}>
                {bubbles.map((b, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                    className={b.role === "user" ? "flex max-w-[min(85%,820px)] flex-col items-end self-end" : "flex w-full max-w-[920px] gap-3"}
                  >
                    {b.role === "user" ? (
                      <>
                        <p className="rounded-2xl rounded-br-md bg-oat-warm px-5 py-3.5 font-anthropic-sans text-[16px] leading-relaxed break-words whitespace-pre-wrap text-slate-dark">
                          {b.text}
                        </p>
                        <span className="mt-1.5 px-1 font-anthropic-sans text-[13px] text-slate-medium">{timeOf(b.at)}</span>
                      </>
                    ) : (
                      <>
                        <Image src="/chatbot.webp" alt="" width={36} height={36} className="mt-1 hidden size-9 shrink-0 rounded-full object-cover sm:block" />
                        {b.state === "pending" ? <Searching /> : <Answer text={b.text} failed={b.state === "failed"} />}
                      </>
                    )}
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>
          )}
        </div>

        <div className="shrink-0 px-3 pb-3 sm:px-8 sm:pb-6">
          <Composer text={text} onText={setText} onSend={() => send()} sending={sending || opening} filters={filters} onFilters={setFilters} customers={customers} />
        </div>
      </section>
    </div>
  );
}
