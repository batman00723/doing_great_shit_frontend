/** Finished meetings need no note, so only the other states are shown. */
export function StatusNote({ status }: { status: string }) {
  if (status === "completed") return null;
  const failed = status === "failed";
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 font-anthropic-sans text-[13px] font-medium ${failed ? "text-[#a3341a]" : "text-slate-medium"}`}
    >
      <span
        aria-hidden
        className={`size-2 rounded-full ${failed ? "bg-[#a3341a]" : "bg-clay motion-safe:animate-pulse"}`}
      />
      {failed ? "Failed" : status === "processing" ? "Processing" : "Waiting"}
    </span>
  );
}
