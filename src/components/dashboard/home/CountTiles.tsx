import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Count } from "@/components/app/Count";
import { folderFor, type Customer } from "@/components/dashboard/customers/types";
import { stickerFor, type Meeting } from "@/components/dashboard/meetings/types";

const tile =
  "group relative flex min-h-[172px] items-end justify-between gap-4 overflow-hidden rounded-3xl border border-stone/60 p-6 outline-offset-4 transition-[border-color,scale] duration-200 hover:border-cloud-dark focus-visible:outline-2 focus-visible:outline-clay-deep active:scale-[0.985]";

function Figure({ value, label }: { value: number; label: string }) {
  return (
    <span className="relative z-10">
      <span className="block font-anthropic-serif text-[56px] leading-none text-slate-dark">
        <Count value={value} />
      </span>
      <span className="mt-2 flex items-center gap-2 font-anthropic-sans text-[15px] font-medium text-slate-dark">
        {label}
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
      </span>
    </span>
  );
}

/** One tape edge for each of the last calls; the pile spreads on hover. */
export function CallsTile({ meetings }: { meetings: Meeting[] }) {
  const pile = meetings.slice(0, 6);
  return (
    <Link href="/dashboard/meetings" className={`${tile} bg-[#f6e3d8]`}>
      <Figure value={meetings.length} label={meetings.length === 1 ? "Call on tape" : "Calls on tape"} />
      <span aria-hidden className="absolute bottom-6 right-6 flex w-[42%] flex-col gap-[2px]">
        {pile.map((m, i) => (
          <span
            key={m.meeting_id}
            style={{ marginLeft: `${((m.meeting_id * 7) % 5) * 3}px`, transitionDelay: `${(pile.length - i) * 18}ms` }}
            className="flex h-[17px] rounded-[2px] bg-gradient-to-b from-[#3a3a38] to-[#161615] p-[3px] pl-3 transition-transform duration-300 group-hover:-translate-x-2 even:group-hover:translate-x-1.5"
          >
            <span className="flex flex-1 rounded-[1px] bg-[#faf5ea]">
              <span className={`w-2 rounded-[1px] ${stickerFor(m.customer.id)}`} />
            </span>
          </span>
        ))}
      </span>
    </Link>
  );
}

/** A fan of folders in the colours of the last customers. */
export function CustomersTile({ customers }: { customers: Customer[] }) {
  const fan = customers.slice(-4);
  return (
    <Link href="/dashboard/customers" className={`${tile} bg-ivory-medium`}>
      <Figure value={customers.length} label={customers.length === 1 ? "Customer" : "Customers"} />
      <span aria-hidden className="absolute bottom-6 right-6 h-24 w-[46%]">
        {fan.map((c, i) => {
          const { front, back } = folderFor(c.id);
          return (
            <span
              key={c.id}
              style={{ right: `${(fan.length - 1 - i) * 22}px`, bottom: `${(fan.length - 1 - i) * 7}px`, transitionDelay: `${i * 25}ms` }}
              className="absolute block h-[62px] w-[84px] transition-transform duration-300 group-hover:-translate-y-2"
            >
              <span className={`absolute left-0 top-0 h-4 w-9 rounded-t-[5px] ${back}`} />
              <span className={`absolute inset-x-0 bottom-0 top-2 rounded-[6px] rounded-tl-none shadow-[0_2px_8px_rgba(60,30,10,0.25)] ${front}`} />
            </span>
          );
        })}
      </span>
    </Link>
  );
}
