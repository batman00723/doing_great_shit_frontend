"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { darkButton, Field, Notice, PasswordField } from "@/components/app/ui";
import { AuthShell } from "@/components/auth/AuthShell";
import { errorText } from "@/lib/api";
import { registerCompany } from "@/lib/auth";
import { hasSession } from "@/lib/session";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ organisation_name: "", admin_name: "", email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, [key]: e.target.value });

  // Somebody who is still signed in goes straight to the app.
  useEffect(() => {
    if (hasSession()) router.replace("/dashboard");
  }, [router]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await registerCompany(form);
      router.push("/admin/dashboard");
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Start your first tape"
      label={form.organisation_name || "Your company"}
      note={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-slate-dark underline underline-offset-4">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="flex flex-col gap-5">
        <Field label="Company name" id="organisation_name" required autoComplete="organization" placeholder="Acme" value={form.organisation_name} onChange={set("organisation_name")} />
        <Field label="Your name" id="admin_name" required autoComplete="name" placeholder="Jane Smith" value={form.admin_name} onChange={set("admin_name")} />
        <Field label="Work email" id="email" type="email" required autoComplete="email" placeholder="jane@acme.com" value={form.email} onChange={set("email")} />
        <PasswordField label="Password" id="password" required autoComplete="new-password" value={form.password} onChange={set("password")} />
        <Notice kind="bad">{error}</Notice>
        <button id="register-submit" type="submit" disabled={busy} className={`${darkButton} min-h-13 w-full text-[16px]`}>
          {busy ? "Creating your account…" : "Create account"}
        </button>
        <p className="font-anthropic-sans text-[13px] leading-relaxed text-slate-medium">
          You become the admin and can add your team next. Read{" "}
          <Link href="/security" className="underline underline-offset-4">
            how your data is handled
          </Link>
          .
        </p>
      </form>
    </AuthShell>
  );
}
