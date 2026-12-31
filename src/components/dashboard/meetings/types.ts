export interface Meeting {
  meeting_id: number;
  title: string;
  meeting_date: string;
  status: string;
  customer: {
    id: number;
    customer_name: string;
    industry: string;
    status: string;
  };
}

/** Sticker colours. A customer keeps the same one on every tape. */
const STICKERS = ["bg-clay", "bg-manilla", "bg-oat-warm", "bg-stone", "bg-[#e8a98c]"];

export const stickerFor = (customerId: number) => STICKERS[customerId % STICKERS.length];

export const titleOf = (m: Meeting) => m.title || "Untitled meeting";

export function formatDate(iso: string, options: Intl.DateTimeFormatOptions) {
  const date = new Date(iso);
  return iso && !Number.isNaN(date.getTime()) ? date.toLocaleDateString("en-US", options) : "No date";
}

/** Newest first, as the API returns them, in one group for each month. */
export function groupByMonth(meetings: Meeting[]) {
  const groups: { month: string; meetings: Meeting[] }[] = [];
  for (const m of meetings) {
    const month = formatDate(m.meeting_date, { month: "long", year: "numeric" });
    const last = groups[groups.length - 1];
    if (last?.month === month) last.meetings.push(m);
    else groups.push({ month, meetings: [m] });
  }
  return groups;
}
