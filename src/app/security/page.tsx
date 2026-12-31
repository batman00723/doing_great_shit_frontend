import type { Metadata } from "next";
import { PublicShell } from "@/components/landing/home/PublicShell";
import { Rise } from "@/components/landing/home/Rise";

export const metadata: Metadata = {
  title: "Security | Smriti",
  description: "What protects your calls in Smriti today, who else processes them, and what is still missing.",
};

const SHEETS = [
  {
    title: "What is there",
    tone: "bg-[#fffdf6] dark:bg-[#1b1a18]",
    tilt: -0.8,
    items: [
      "Customers, meetings and reports are shown only to the salesperson they belong to.",
      "Only an admin can add people to a company.",
      "Passwords are stored as hashes, never as text.",
      "Sign-ins expire and have to be renewed.",
    ],
  },
  {
    title: "Who else sees a call",
    tone: "bg-manilla dark:bg-[#2a241a]",
    tilt: 0.7,
    items: [
      "Groq turns recordings into text and works on reports.",
      "OpenRouter and Google run the models that write reports and answers.",
      "Voyage AI prepares the text for search.",
      "Brevo sends the reports that you email.",
    ],
  },
  {
    title: "What is missing",
    tone: "bg-[#f2c7b1] dark:bg-[#33201a]",
    tilt: -0.5,
    items: [
      "You cannot delete a call by yourself yet.",
      "Nobody from outside has audited Smriti.",
      "It is an early product, built by one person.",
    ],
  },
];

export default function SecurityPage() {
  return (
    <PublicShell>
      <section className="w-full max-w-[1280px] px-6 pb-36 pt-20 lg:pt-28">
        <Rise>
          <h1 className="max-w-[900px] text-[56px] leading-[1.02] tracking-tight text-balance text-slate-dark sm:text-[84px] dark:text-white">
            Use it at <span className="text-clay-deep dark:text-clay">your own risk.</span>
          </h1>
          <p className="mt-7 max-w-[560px] font-anthropic-sans text-[18px] leading-relaxed text-slate-medium dark:text-white/70">
            Apne data ki zimmedari aapki hogi. So here is what protects it, who processes it, and what is not there yet. Keep confidential calls
            out of Smriti for now.
          </p>
        </Rise>
        <div className="mt-16 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {SHEETS.map((sheet, i) => (
            <Rise
              key={sheet.title}
              tilt={sheet.tilt}
              delay={i * 0.08}
              className={`rounded-[6px] p-8 text-slate-dark shadow-[0_22px_44px_-24px_rgba(60,30,10,0.55)] dark:text-white ${sheet.tone}`}
            >
              <h2 className="text-[30px] leading-tight tracking-tight dark:text-white">{sheet.title}</h2>
              <ul className="mt-6 flex flex-col gap-4 font-anthropic-sans text-[16px] leading-relaxed">
                {sheet.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Rise>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
