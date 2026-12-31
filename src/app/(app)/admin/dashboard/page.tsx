"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ChangeEvent, type FormEvent, type PointerEvent } from "react";
import { darkButton, Field, Notice, PageHead, PasswordField } from "@/components/app/ui";
import { isAdmin, useUser } from "@/components/app/UserContext";
import { api, errorText } from "@/lib/api";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

const EMPTY = { salesperson_name: "", email: "", password: "" };

/** A name badge on a ribbon. It swings with the pointer and a little with each new letter. */
function Badge({ name, email, organisation }: { name: string; email: string; organisation: string }) {
  const reduced = useReducedMotionSafe();
  const target = useMotionValue(0);
  const rotate = useSpring(target, { stiffness: 60, damping: 5 });

  useEffect(() => {
    if (!reduced && name) rotate.jump(rotate.get() + (name.length % 2 ? 1.4 : -1.4));
  }, [name, reduced, rotate]);

  const swing = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const box = e.currentTarget.getBoundingClientRect();
    target.set(-((e.clientX - box.left) / box.width - 0.5) * 14);
  };

  return (
    <div
      aria-hidden
      onPointerMove={swing}
      onPointerLeave={() => target.set(0)}
      className="relative flex justify-center overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_50%_60%,#f6e3d0,#efe7d9_60%,#ebe4d6)] pb-14"
    >
      <motion.div style={{ rotate, transformOrigin: "50% 0" }} className="flex flex-col items-center">
        <span className="h-24 w-7 bg-gradient-to-r from-[#b5553a] via-clay to-[#b5553a]" />
        <span className="-mb-3 h-7 w-9 rounded-b-md border-4 border-slate-medium bg-transparent" />
        <div className="w-[250px] rounded-2xl bg-white px-6 pb-7 pt-5 shadow-[0_24px_44px_-20px_rgba(60,30,10,0.6)]">
          <span className="mx-auto block h-2.5 w-14 rounded-full bg-[#e2dccf] shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]" />
          <p className="mt-5 truncate text-center font-anthropic-sans text-[14px] font-medium text-slate-medium">{organisation}</p>
          <span className="mx-auto mt-4 flex size-24 items-center justify-center rounded-full bg-manilla font-anthropic-serif text-[44px] text-slate-dark">
            {name.trim().charAt(0).toUpperCase() || "?"}
          </span>
          <p className="mt-4 line-clamp-2 min-h-9 text-center text-[32px] leading-[1.05] break-words text-slate-dark" style={{ fontFamily: "var(--font-caveat), cursive" }}>
            {name || "New teammate"}
          </p>
          <p className="mt-2 min-h-5 truncate text-center font-anthropic-sans text-[13px] text-slate-medium">{email || "Salesperson"}</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function TeamPage() {
  const router = useRouter();
  const user = useUser();
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ kind: "good" | "bad"; text: string } | null>(null);
  const allowed = isAdmin(user);

  useEffect(() => {
    if (user && !allowed) router.push("/dashboard/customers");
  }, [user, allowed, router]);

  const set = (key: keyof typeof EMPTY) => (e: ChangeEvent<HTMLInputElement>) => {
    setResult(null);
    setForm({ ...form, [key]: e.target.value });
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setResult(null);
    try {
      await api("/auth/register-salesperson", { json: form });
      setResult({ kind: "good", text: `${form.salesperson_name} can sign in now with ${form.email} and the password you chose.` });
      setForm(EMPTY);
    } catch (err) {
      setResult({ kind: "bad", text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  if (!user || !allowed) return null;

  return (
    <div className="mx-auto w-full max-w-[1000px] pb-20 pt-4">
      <PageHead title="Team" note="Everyone you add gets their own customers, calls and reports." />
      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-14">
        <Badge name={form.salesperson_name} email={form.email} organisation={user.organisation} />
        <form onSubmit={submit} className="flex flex-col gap-5">
          <h2 className="text-[28px] leading-tight tracking-tight">Add a salesperson</h2>
          <Field label="Full name" required autoComplete="off" placeholder="Jane Smith" value={form.salesperson_name} onChange={set("salesperson_name")} />
          <Field label="Work email" required type="email" autoComplete="off" placeholder="jane@acme.com" value={form.email} onChange={set("email")} />
          <PasswordField label="First password" required autoComplete="new-password" value={form.password} onChange={set("password")} />
          <Notice kind={result?.kind ?? "good"}>{result?.text}</Notice>
          <button type="submit" disabled={busy} className={`${darkButton} min-h-12 self-start px-8`}>
            {busy ? "Adding…" : "Add to the team"}
          </button>
        </form>
      </div>
    </div>
  );
}
