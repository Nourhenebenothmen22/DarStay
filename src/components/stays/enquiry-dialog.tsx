"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { submitEnquiry, type EnquiryState } from "@/app/stays/[slug]/actions";

type Props = {
  staySlug: string;
  stayName: string;
};

const initial: EnquiryState = { status: "idle", message: "" };
const input = "mt-2 h-12 w-full border border-hairline bg-canvas px-3 text-[1rem] text-forest outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";
const label = "block text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-muted";

export function EnquiryDialog({ staySlug, stayName }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const searchParams = useSearchParams();
  const defaultFrom = searchParams.get("from") ?? "";
  const defaultTo = searchParams.get("to") ?? "";
  const defaultGuests = searchParams.get("guests") ?? "2";

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <div className="mt-10 border-t border-hairline pt-8 lg:pt-10">
      <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-accent-ink">Plan your stay</p>
      <h2 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] tracking-[-0.015em] text-forest">Request this stay</h2>
      <p className="mt-5 max-w-[38rem] text-[1rem] leading-[1.75] text-muted">
        Send a note about {stayName}. This is not a booking or availability confirmation.
      </p>
      <button type="button" onClick={() => setOpen(true)} className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-forest px-8 text-[1rem] font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto">
        <span>Request this stay</span><span aria-hidden="true">→</span>
      </button>

      <dialog ref={ref} aria-labelledby="enquiry-title" onClose={() => setOpen(false)} className="m-auto w-[min(42rem,calc(100vw-2rem))] max-w-none border border-hairline bg-canvas p-0 text-ink backdrop:bg-forest-deep/55">
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-accent-ink">Enquiry</p>
              <h2 id="enquiry-title" className="mt-3 font-display text-[2rem] leading-[1.1] text-forest">{stayName}</h2>
            </div>
            <button type="button" aria-label="Close enquiry form" onClick={() => setOpen(false)} className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-hairline text-forest hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas">×</button>
          </div>

          <form action={action} className="mt-8 grid gap-5">
            <input type="hidden" name="slug" value={staySlug} />
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label>Company <input name="company" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="enquiry-name" className={label}>Name</label><input id="enquiry-name" name="name" required autoComplete="name" className={input} /></div>
              <div><label htmlFor="enquiry-email" className={label}>Email</label><input id="enquiry-email" name="email" type="email" required autoComplete="email" className={input} /></div>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <div><label htmlFor="enquiry-from" className={label}>Check-in</label><input id="enquiry-from" name="from" type="date" defaultValue={defaultFrom} className={input} /></div>
              <div><label htmlFor="enquiry-to" className={label}>Check-out</label><input id="enquiry-to" name="to" type="date" defaultValue={defaultTo} className={input} /></div>
              <div><label htmlFor="enquiry-guests" className={label}>Guests</label><input id="enquiry-guests" name="guests" type="number" min={1} max={20} defaultValue={defaultGuests || "2"} className={input} /></div>
            </div>
            <div>
              <label htmlFor="enquiry-message" className={label}>Message</label>
              <textarea id="enquiry-message" name="message" required minLength={10} rows={5} className="mt-2 w-full border border-hairline bg-canvas px-3 py-3 text-[1rem] leading-[1.7] text-forest outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas" placeholder="Tell the host a little about your plans." />
            </div>

            <p aria-live="polite" className={`min-h-6 text-[0.9375rem] leading-[1.6] ${state.status === "error" ? "text-accent-ink" : state.status === "success" ? "text-forest" : "text-muted"}`}>
              {state.message || "No payment is taken. Your request is sent by email."}
            </p>

            <div className="flex flex-wrap items-center gap-4 border-t border-hairline pt-5">
              <button type="submit" disabled={pending} className="inline-flex min-h-12 items-center justify-center gap-3 bg-forest px-7 text-[1rem] font-medium text-ivory transition-colors hover:bg-forest-deep disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas">
                {pending ? "Sending..." : "Send request"}
              </button>
              <button type="button" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center px-2 text-[0.9375rem] text-forest underline underline-offset-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">Cancel</button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}
