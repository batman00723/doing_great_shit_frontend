"use client";

import { motion } from "motion/react";
import { AudioLines, FileText, Video, X } from "lucide-react";
import { useEffect, useRef, useState, type DragEvent, type FormEvent } from "react";
import { darkButton, inputClass, Labelled, Notice } from "@/components/app/ui";
import type { Customer } from "@/components/dashboard/customers/types";
import { api, errorText } from "@/lib/api";

const TABS = [
  { id: "transcript", label: "Transcript", Icon: FileText },
  { id: "audio", label: "Recording", Icon: AudioLines },
  { id: "bot", label: "Live call", Icon: Video },
] as const;
const AUDIO = [".mp3", ".wav", ".m4a", ".ogg"];

/** Adds a call from a transcript or a recording. */
export function NewMeeting({ customers, onClose, onAdded }: { customers: Customer[]; onClose: () => void; onAdded: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("transcript");
  const [customer, setCustomer] = useState("");
  const [transcript, setTranscript] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ kind: "good" | "bad"; text: string } | null>(null);

  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    return () => el?.close();
  }, []);

  const take = (chosen?: File) => {
    if (!chosen) return;
    if (!AUDIO.some((end) => chosen.name.toLowerCase().endsWith(end))) {
      setResult({ kind: "bad", text: "This file type cannot be read. Use mp3, wav, m4a or ogg." });
      return;
    }
    setResult(null);
    setFile(chosen);
  };
  const drop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    take(e.dataTransfer.files[0]);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (tab === "audio" && !file) {
      setResult({ kind: "bad", text: "Choose a recording first." });
      return;
    }
    setBusy(true);
    setResult(null);
    try {
      let started: boolean;
      if (tab === "audio") {
        const form = new FormData();
        form.append("audio_file", file!);
        form.append("customer_id", customer);
        const res = await api<{ status?: string }>(`/audio/analyse?customer_id=${customer}`, { form });
        started = res.status !== "error";
      } else {
        const res = await api<{ meeting?: number }>("/analyse/report", {
          json: { transcript, customer_id: Number(customer) },
        });
        started = res.meeting !== undefined;
      }
      // The backend reports some failures with a normal status.
      if (!started) throw new Error("The report could not be started. Try again in a moment.");
      setResult({ kind: "good", text: "Smriti is writing the report. It will appear under Meetings." });
      setTranscript("");
      setFile(null);
      onAdded();
    } catch (err) {
      setResult({ kind: "bad", text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <dialog
      ref={dialog}
      data-lenis-prevent
      aria-labelledby="new-meeting-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto max-h-[calc(100svh-24px)] w-[calc(100%-24px)] max-w-[560px] overflow-visible bg-transparent p-0 backdrop:bg-slate-dark/45 backdrop:backdrop-blur-[3px]"
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 340, damping: 30 }}
        className="max-h-[calc(100svh-24px)] overflow-y-auto rounded-3xl bg-ivory-light p-6 text-slate-dark shadow-[0_30px_80px_rgba(20,15,10,0.4)] sm:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id="new-meeting-title" className="text-[30px] leading-tight tracking-tight">
            Add a meeting
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 -mt-1 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-medium transition-colors hover:bg-ivory-medium hover:text-slate-dark"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <div className="mb-6 flex rounded-2xl bg-oat-warm/60 p-1">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              onClick={() => {
                setTab(id);
                setResult(null);
              }}
              className="relative flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 font-anthropic-sans text-[14px] font-medium text-slate-dark"
            >
              {tab === id && (
                <motion.span
                  layoutId="meeting-tab"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-xl bg-white shadow-[0_1px_4px_rgba(60,30,10,0.18)]"
                />
              )}
              <Icon className="relative hidden size-4 sm:block" aria-hidden />
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>

        {tab === "bot" ? (
          <p className="font-anthropic-sans text-[15px] leading-relaxed text-slate-medium">
            Soon Smriti will be able to join a call by its link and take notes there. Until then, add the transcript or the recording after the call.
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-5">
            <Labelled label="Customer" htmlFor="meeting-customer">
              <select id="meeting-customer" required value={customer} onChange={(e) => setCustomer(e.target.value)} className={inputClass}>
                <option value="">{customers.length ? "Choose a customer" : "Add a customer first"}</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.customer_name}
                  </option>
                ))}
              </select>
            </Labelled>

            {tab === "transcript" ? (
              <Labelled label="Transcript" htmlFor="meeting-transcript">
                <textarea
                  id="meeting-transcript"
                  required
                  rows={7}
                  placeholder="Paste what was said"
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  className={`${inputClass} resize-none py-3 leading-relaxed`}
                />
              </Labelled>
            ) : (
              <div>
                <input ref={picker} type="file" aria-label="Recording" accept={AUDIO.join(",")} onChange={(e) => take(e.target.files?.[0])} className="hidden" />
                <button
                  type="button"
                  onClick={() => picker.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setOver(true);
                  }}
                  onDragLeave={() => setOver(false)}
                  onDrop={drop}
                  className={`flex w-full cursor-pointer flex-col items-center gap-4 rounded-2xl border-2 border-dashed px-5 py-8 font-anthropic-sans transition-colors ${over ? "border-clay-deep bg-[#f6e3d8]" : "border-stone bg-white hover:border-cloud-dark"}`}
                >
                  <span aria-hidden className="flex h-10 items-center gap-[3px]">
                    {Array.from({ length: 30 }, (_, i) => (
                      <motion.span
                        key={i}
                        animate={{ scaleY: file || over ? 0.25 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 0.75 : 0.12 }}
                        transition={{ type: "spring", stiffness: 260, damping: 16, delay: i * 0.012 }}
                        className={`h-full w-1 rounded-full ${file || over ? "bg-clay" : "bg-stone"}`}
                      />
                    ))}
                  </span>
                  <span className="max-w-full truncate text-[15px] font-medium text-slate-dark">
                    {file ? file.name : "Drop a recording here, or choose one"}
                  </span>
                  <span className="text-[13px] text-slate-medium">
                    {file ? `${(file.size / 1024 / 1024).toFixed(1)} MB, click to change` : "mp3, wav, m4a or ogg"}
                  </span>
                </button>
              </div>
            )}

            <Notice kind={result?.kind ?? "good"}>{result?.text}</Notice>
            <button type="submit" disabled={busy} className={`${darkButton} min-h-12 w-full`}>
              {busy ? "Sending…" : "Write the report"}
            </button>
          </form>
        )}
      </motion.div>
    </dialog>
  );
}
