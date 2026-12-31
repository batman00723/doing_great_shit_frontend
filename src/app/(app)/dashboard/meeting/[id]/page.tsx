"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Pencil, Send, X } from "lucide-react";
import Link from "next/link";
import { use, useCallback, useEffect, useRef, useState } from "react";
import { darkButton, lightButton, PageMessage } from "@/components/app/ui";
import { cleanHtml, markAll, replaceAll } from "@/components/dashboard/meetings/findInReport";
import { StatusNote } from "@/components/dashboard/meetings/StatusNote";
import { Tape3D } from "@/components/dashboard/meetings/Tape3D";
import { formatDate, titleOf, type Meeting } from "@/components/dashboard/meetings/types";
import { api, ApiError, errorText } from "@/lib/api";
import { useLoad } from "@/lib/useLoad";

type FullMeeting = Meeting & { customer: Meeting["customer"] & { email?: string | null } };

const small = "min-h-11 min-w-0 flex-1 rounded-xl border border-stone bg-white px-3.5 font-anthropic-sans text-[15px] text-slate-dark outline-none transition-colors placeholder:text-slate-medium/80 focus:border-clay-deep";

export default function MeetingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const load = useCallback(async () => {
    const [report, meetings] = await Promise.all([
      api<{ html?: string }>(`/analyse/${id}/report`).then(
        (r) => r.html || null,
        (e) => {
          // No report yet is a normal state of a meeting, not a failure of the page.
          if (e instanceof ApiError && e.status === 404) return null;
          throw e;
        },
      ),
      api<FullMeeting[]>("/analyse/meetings"),
    ]);
    const meeting = meetings.find((m) => m.meeting_id === Number(id));
    if (!meeting) throw new Error("This meeting is not in your list.");
    return { report, meeting };
  }, [id]);
  const { data, loading, error, retry } = useLoad(load);

  const [saved, setSaved] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState<"save" | "send" | null>(null);
  const [find, setFind] = useState("");
  const [by, setBy] = useState("");
  const [found, setFound] = useState("");
  const [toast, setToast] = useState<{ good: boolean; title: string; text: string } | null>(null);
  const editor = useRef<HTMLDivElement>(null);
  const html = saved ?? data?.report ?? null;

  // React leaves this element alone, because its content is edited by hand.
  useEffect(() => {
    if (editor.current && html !== null) editor.current.innerHTML = html;
  }, [html]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5500);
    return () => clearTimeout(timer);
  }, [toast]);

  const cancel = () => {
    if (editor.current && html !== null) editor.current.innerHTML = html;
    setEditing(false);
    setFound("");
  };

  const save = async () => {
    if (!editor.current) return;
    const updated = cleanHtml(editor.current);
    setBusy("save");
    try {
      await api(`/analyse/${id}/report`, { json: { html_report: updated } });
      setSaved(updated);
      setEditing(false);
      setFound("");
      setToast({ good: true, title: "Report saved", text: "Your changes are in the report." });
    } catch (e) {
      setToast({ good: false, title: "Not saved", text: errorText(e) });
    } finally {
      setBusy(null);
    }
  };

  const send = async () => {
    setBusy("send");
    try {
      const res = await api<{ email?: string }>(`/analyse/${id}/send-email`, { json: {} });
      const to = res.email || data?.meeting.customer.email;
      setToast({ good: true, title: "Report sent", text: to ? `It is on its way to ${to}.` : "It is on its way to the customer." });
    } catch (e) {
      setToast({ good: false, title: "Not sent", text: errorText(e) });
    } finally {
      setBusy(null);
    }
  };

  const say = (count: number, verb: string) => setFound(count ? `${count} ${verb}` : "Nothing found");

  if (loading) {
    return (
      <div role="status" className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-12 pt-16 lg:grid-cols-[340px_minmax(0,1fr)]">
        <span className="sr-only">Loading the report</span>
        <span className="aspect-[1.35] rounded-3xl bg-stone/40 motion-safe:animate-pulse" />
        <span className="h-[70vh] rounded-lg bg-stone/40 motion-safe:animate-pulse" />
      </div>
    );
  }
  if (error || !data) {
    return (
      <div className="mx-auto w-full max-w-[1180px] pt-4">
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
      </div>
    );
  }

  const { meeting } = data;
  const { customer } = meeting;

  return (
    <div className="mx-auto w-full max-w-[1180px] pb-20 pt-2 max-md:overflow-x-clip">
      <Link
        href="/dashboard/meetings"
        className="group mb-6 inline-flex min-h-11 items-center gap-2 font-anthropic-sans text-[14px] font-medium text-slate-medium transition-colors hover:text-slate-dark"
      >
        <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden />
        All meetings
      </Link>

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[340px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-[81px]">
          <Tape3D label={titleOf(meeting)} tapeKey={meeting.meeting_id} />
          <h1 className="mt-6 text-[32px] leading-[1.12] tracking-tight break-words">{titleOf(meeting)}</h1>
          <p className="mt-2 font-anthropic-sans text-[15px] leading-relaxed text-slate-medium">
            <Link href={`/dashboard/customers/${customer.id}`} className="text-slate-dark underline decoration-stone underline-offset-4 transition-colors hover:decoration-slate-dark">
              {customer.customer_name}
            </Link>
            <br />
            {formatDate(meeting.meeting_date, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
          </p>
          <StatusNote status={meeting.status} />

          {html !== null && (
            <div className="mt-6 flex flex-col gap-3">
              {editing ? (
                <div className="flex gap-3">
                  <button type="button" onClick={cancel} className={`${lightButton} flex-1`}>
                    Cancel
                  </button>
                  <button type="button" onClick={save} disabled={busy !== null} className={`${darkButton} flex-1`}>
                    {busy === "save" ? "Saving…" : "Save"}
                  </button>
                </div>
              ) : (
                <>
                  <button type="button" onClick={send} disabled={busy !== null} className={`${darkButton} group min-h-12`}>
                    <Send className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    {busy === "send" ? "Sending…" : "Email to customer"}
                  </button>
                  <button type="button" onClick={() => setEditing(true)} disabled={busy !== null} className={`${lightButton} min-h-12`}>
                    <Pencil className="size-4" aria-hidden />
                    Edit report
                  </button>
                  <p className="font-anthropic-sans text-[13px] leading-relaxed break-words text-slate-medium">
                    {customer.email ? `Goes straight to ${customer.email}.` : "This customer has no email address saved."}
                  </p>
                </>
              )}
            </div>
          )}
        </aside>

        <div className="min-w-0">
          <AnimatePresence initial={false}>
            {editing && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 36 }}
                className="sticky top-[49px] z-20 -mx-1 overflow-hidden"
              >
                <div className="mx-1 mb-6 mt-3 rounded-2xl bg-manilla p-4">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="flex min-w-0 flex-1 gap-2">
                      <input
                        aria-label="Find in the report"
                        placeholder="Find"
                        value={find}
                        onChange={(e) => {
                          setFind(e.target.value);
                          setFound("");
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && find && editor.current) say(markAll(editor.current, find), "found");
                        }}
                        className={small}
                      />
                      <button type="button" disabled={!find} onClick={() => editor.current && say(markAll(editor.current, find), "found")} className={`${lightButton} px-4`}>
                        Find
                      </button>
                    </div>
                    <div className="flex min-w-0 flex-1 gap-2">
                      <input aria-label="Replace with" placeholder="Replace with" value={by} onChange={(e) => setBy(e.target.value)} className={small} />
                      <button type="button" disabled={!find} onClick={() => editor.current && say(replaceAll(editor.current, find, by), "replaced")} className={`${lightButton} px-4`}>
                        Replace all
                      </button>
                    </div>
                  </div>
                  <p role="status" className="mt-2.5 font-anthropic-sans text-[13px] text-slate-medium">
                    {found || "Click into the page to change any text."}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {html === null ? (
            <PageMessage
              action={
                meeting.status !== "failed" && (
                  <button type="button" onClick={retry} className={darkButton}>
                    Check again
                  </button>
                )
              }
            >
              {meeting.status === "failed"
                ? "The report for this call could not be written. Add the transcript or the recording again from the dashboard."
                : "Smriti is still writing this report. It will be here when it is done."}
            </PageMessage>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 26 }}
              className="relative isolate"
            >
              <span aria-hidden className="absolute inset-0 -z-10 translate-y-2 rotate-[0.9deg] rounded-lg bg-[#f1ece1] shadow-[0_2px_10px_rgba(60,30,10,0.12)]" />
              <span aria-hidden className="absolute inset-0 -z-10 translate-y-1 -rotate-[0.5deg] rounded-lg bg-[#f8f4ea] shadow-[0_2px_10px_rgba(60,30,10,0.12)]" />
              <div
                ref={editor}
                contentEditable={editing}
                suppressContentEditableWarning
                role={editing ? "textbox" : undefined}
                aria-multiline={editing || undefined}
                aria-label={editing ? "Report" : undefined}
                className={`report overflow-x-auto rounded-lg bg-white shadow-[0_18px_50px_-24px_rgba(60,30,10,0.45)] transition-shadow duration-300 ${editing ? "outline-2 outline-offset-4 outline-clay" : ""}`}
              />
            </motion.div>
          )}
        </div>
      </div>

      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-20 z-50 flex justify-end md:bottom-8 md:right-8">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className={`pointer-events-auto flex w-full max-w-[400px] items-start gap-3 rounded-2xl p-4 pl-5 font-anthropic-sans text-white shadow-[0_20px_50px_rgba(20,15,10,0.35)] ${toast.good ? "bg-slate-dark" : "bg-[#8a2b14]"}`}
            >
              <div className="min-w-0 flex-1 py-1.5">
                <p className="text-[15px] font-medium">{toast.title}</p>
                <p className="mt-0.5 text-[14px] leading-relaxed break-words text-white/85">{toast.text}</p>
              </div>
              <button type="button" onClick={() => setToast(null)} aria-label="Dismiss" className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/15">
                <X className="size-4" aria-hidden />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
