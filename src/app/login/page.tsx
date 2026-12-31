"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { darkButton, Field, Notice, PasswordField } from "@/components/app/ui";
import { AuthShell } from "@/components/auth/AuthShell";
import { signIn } from "@/lib/auth";
import { errorText } from "@/lib/api";
import { hasSession } from "@/lib/session";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const name = email.split("@")[0].slice(0, 24);

  // Somebody who is still signed in goes straight to the app.
  useEffect(() => {
    if (hasSession()) router.replace("/dashboard");
  }, [router]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await signIn(email, password);
      router.push("/dashboard");
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      label={name ? `Calls of ${name}` : "Where were we?"}
      note={
        <>
          New here?{" "}
          <Link href="/register" className="font-medium text-slate-dark underline underline-offset-4">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="flex flex-col gap-5">
        <Field label="Email" id="email" type="email" required autoComplete="email" placeholder="jane@acme.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <PasswordField label="Password" id="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Notice kind="bad">{error}</Notice>
        <button id="login-submit" type="submit" disabled={busy} className={`${darkButton} min-h-13 w-full text-[16px]`}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </AuthShell>
  );
}
