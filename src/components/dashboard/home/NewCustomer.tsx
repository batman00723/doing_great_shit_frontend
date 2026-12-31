"use client";

import { ImagePlus, Trash2 } from "lucide-react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { darkButton, Field, Labelled, lightButton, Notice } from "@/components/app/ui";
import { FolderShell } from "@/components/dashboard/customers/Folder";
import { Logo, Status } from "@/components/dashboard/customers/parts";
import { bareAddress, type Customer } from "@/components/dashboard/customers/types";
import { api, errorText } from "@/lib/api";

const EMPTY = { customer_name: "", email: "", industry: "", website: "", status: "Lead" };
const STATUSES = ["Lead", "Active", "Closed"];
const MAX_PHOTO = 500 * 1024;

/** The form for a new customer, beside the folder that is being made. `tone` is its likely colour. */
export function NewCustomer({ tone, onAdded }: { tone: number; onAdded: (customer: Customer) => void }) {
  const [form, setForm] = useState(EMPTY);
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ kind: "good" | "bad"; text: string } | null>(null);
  const picker = useRef<HTMLInputElement>(null);

  const set = (key: keyof typeof EMPTY) => (e: ChangeEvent<HTMLInputElement>) => {
    setResult(null);
    setForm({ ...form, [key]: e.target.value });
  };

  const pick = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > MAX_PHOTO) {
      setResult({ kind: "bad", text: "This picture is larger than 500 KB. Choose a smaller one." });
      return;
    }
    setResult(null);
    const reader = new FileReader();
    reader.onload = () => setPhoto({ file, url: String(reader.result) });
    reader.readAsDataURL(file);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setResult(null);
    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.append(key, value));
    if (photo) body.append("photo", photo.file);
    try {
      const customer = await api<Customer>("/customers/create", { form: body });
      setResult({ kind: "good", text: `${form.customer_name} has a folder now.` });
      setForm(EMPTY);
      setPhoto(null);
      onAdded(customer);
    } catch (err) {
      setResult({ kind: "bad", text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section
      id="new-customer"
      aria-labelledby="new-customer-title"
      className="scroll-mt-20 rounded-3xl border border-stone/60 bg-white p-6 sm:p-9"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-14">
        <div className="flex flex-col">
          <h2 id="new-customer-title" className="text-[30px] leading-tight tracking-tight">
            New customer
          </h2>
          <p className="mt-2 font-anthropic-sans text-[15px] leading-relaxed text-slate-medium">
            Every call with them is kept in one folder.
          </p>
          <div aria-hidden className="mt-9 max-w-[340px]">
            <FolderShell tone={tone} open={!!form.customer_name} tab={<Status status={form.status} />}>
              <div className="flex items-center gap-4">
                <Logo name={form.customer_name || "?"} image={photo?.url} />
                <div className="min-w-0">
                  <p className="truncate font-anthropic-serif text-[24px] leading-tight text-slate-dark">{form.customer_name || "Company name"}</p>
                  <p className="truncate font-anthropic-sans text-[14px] text-slate-medium">{form.industry || "Industry"}</p>
                </div>
              </div>
              <div className="mt-6 flex min-h-12 flex-col justify-end gap-1 font-anthropic-sans text-[14px] text-slate-dark">
                <p className="truncate">{form.email}</p>
                <p className="truncate">{bareAddress(form.website)}</p>
              </div>
            </FolderShell>
          </div>
        </div>

        <form onSubmit={submit} className="flex min-w-0 flex-col gap-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Company name" required placeholder="Acme" value={form.customer_name} onChange={set("customer_name")} />
            <Field label="Contact email" required type="email" placeholder="contact@acme.com" value={form.email} onChange={set("email")} />
            <Field label="Industry" optional placeholder="Software" value={form.industry} onChange={set("industry")} />
            <Field label="Website" optional type="url" placeholder="https://acme.com" value={form.website} onChange={set("website")} />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 font-anthropic-sans text-[14px] font-medium text-slate-dark">Status</legend>
              <div className="flex rounded-xl border border-stone bg-white p-1">
                {STATUSES.map((status) => (
                  <label
                    key={status}
                    className="flex min-h-10 flex-1 cursor-pointer items-center justify-center rounded-lg font-anthropic-sans text-[14px] text-slate-medium transition-colors hover:text-slate-dark has-checked:bg-oat-warm has-checked:font-medium has-checked:text-slate-dark has-focus-visible:outline-2 has-focus-visible:outline-clay-deep"
                  >
                    <input type="radio" name="status" value={status} checked={form.status === status} onChange={set("status")} className="sr-only" />
                    {status}
                  </label>
                ))}
              </div>
            </fieldset>
            <Labelled label="Logo or photo" optional>
              <input ref={picker} type="file" aria-label="Logo or photo" accept="image/png,image/jpeg,image/webp" onChange={pick} className="hidden" />
              <button
                type="button"
                onClick={() => (photo ? setPhoto(null) : picker.current?.click())}
                className={`${lightButton} min-h-[50px] rounded-xl font-normal`}
              >
                {photo ? <Trash2 className="size-4" aria-hidden /> : <ImagePlus className="size-4" aria-hidden />}
                {photo ? "Remove picture" : "Choose, up to 500 KB"}
              </button>
            </Labelled>
          </div>
          <Notice kind={result?.kind ?? "good"}>{result?.text}</Notice>
          <button type="submit" disabled={busy} className={`${darkButton} mt-1 min-h-12 self-start px-8`}>
            {busy ? "Adding…" : "Add customer"}
          </button>
        </form>
      </div>
    </section>
  );
}
