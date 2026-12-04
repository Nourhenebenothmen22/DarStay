"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { submitEnquiry, type EnquiryState } from "@/app/stays/[slug]/actions";
import { isMonthInSeason } from "@/lib/plan-stay";

type Props = { staySlug: string; stayName: string; staySeason: string; maxGuests: number };
type Errors = Partial<Record<"name" | "email" | "from" | "to" | "guests" | "message", string>>;

const initial: EnquiryState = { status: "idle", message: "" };
const inputBase = "mt-2 h-12 w-full border bg-canvas px-3 text-[1rem] text-forest outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";
const labelBase = "block text-[0.9375rem] leading-[1.5] text-ink";
const hint = "mt-2 text-[0.875rem] leading-[1.5] text-muted";
const errText = "mt-2 text-[0.875rem] leading-[1.5] text-accent-ink";

function plusDay(iso: string) { const d = new Date(iso + "T00:00:00"); if (Number.isNaN(d.getTime())) return ""; d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10); }
function isEmail(value: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); }

export function EnquiryDialog({ staySlug, stayName, staySeason, maxGuests }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(submitEnquiry, initial);
  const [errors, setErrors] = useState<Errors>({});
  const [dirty, setDirty] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [minFrom, setMinFrom] = useState("");
  const searchParams = useSearchParams();
  const [from, setFrom] = useState(searchParams.get("from") ?? "");
  const [to, setTo] = useState(searchParams.get("to") ?? "");
  const [guests, setGuests] = useState(Math.min(maxGuests, Math.max(1, Number(searchParams.get("guests") || 2))));
  const minTo = from ? plusDay(from) : (minFrom ? plusDay(minFrom) : "");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => dialog.querySelector<HTMLElement>('input[name="name"]')?.focus());
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => { if (state.status === "success") successRef.current?.focus(); }, [state.status]);

  function seasonWarning(date: string) {
    if (!date) return "";
    const d = new Date(date + "T00:00:00");
    if (Number.isNaN(d.getTime())) return "";
    return isMonthInSeason(d.getMonth(), staySeason) ? "" : `This date is outside the usual season (${staySeason}). You can still send the request.`;
  }

  function validate(values: { name: string; email: string; from: string; to: string; guests: number; message: string }) {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = "Enter your name.";
    if (!isEmail(values.email.trim())) next.email = "Enter a valid email address.";
    if (values.from && values.to && values.to <= values.from) next.to = "Check-out must be after check-in.";
    if (values.guests < 1 || values.guests > maxGuests) next.guests = `Choose between 1 and ${maxGuests} guests.`;
    if (values.message.trim().length < 10) next.message = "Add a short message (at least 10 characters).";
    return next;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    const fd = new FormData(form);
    const values = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      from: String(fd.get("from") ?? ""),
      to: String(fd.get("to") ?? ""),
      guests: Number(fd.get("guests") ?? 0),
      message: String(fd.get("message") ?? ""),
    };
    const next = validate(values);
    setErrors(next);
    setSubmitted(true);
    if (Object.keys(next).length > 0) {
      e.preventDefault();
      const first = ["name", "email", "from", "to", "guests", "message"].find((k) => next[k as keyof Errors]) as keyof Errors | undefined;
      if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }

  function requestClose() {
    if (dirty && state.status !== "success" && !window.confirm("Discard this enquiry? Your message has not been sent.")) return;
    setOpen(false);
  }

  const fieldClass = (name: keyof Errors) => `${inputBase} ${errors[name] ? "border-accent" : "border-hairline"}`;
  const errorIds = Object.keys(errors).filter((k) => errors[k as keyof Errors]);

  return (
    <div className="mt-10 border-t border-hairline pt-8 lg:pt-10">
      <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.01em] text-forest">Request this stay</h2>
      <p className="mt-5 max-w-[38rem] text-[1rem] leading-[1.75] text-muted">Send a note about {stayName}. This is not a booking or availability confirmation.</p>
      <button type="button" onClick={() => { const d = new Date(); d.setHours(0,0,0,0); setMinFrom(d.toISOString().slice(0,10)); setOpen(true); }} className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-forest px-8 text-[1rem] font-medium text-ivory transition-colors hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:w-auto">
        <span>Request this stay</span><span aria-hidden="true">→</span>
      </button>

      <dialog ref={dialogRef} aria-labelledby="enquiry-title" onClose={() => { setOpen(false); }}
        onCancel={(e) => { if (dirty && state.status !== "success") { e.preventDefault(); requestClose(); } }}
        onClick={(e) => { if (e.target === e.currentTarget) requestClose(); }}
        className="m-auto w-[min(42rem,calc(100vw-2rem))] max-w-none border border-hairline bg-canvas p-0 text-ink backdrop:bg-forest-deep/55">
        <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.9375rem] leading-[1.5] text-muted">Enquiry</p>
              <h2 id="enquiry-title" className="mt-2 font-display text-[2rem] leading-[1.1] text-forest">{stayName}</h2>
            </div>
            <button type="button" aria-label="Close" onClick={requestClose} className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-hairline text-forest hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas">×</button>
          </div>

          {state.status === "success" ? (
            <div className="mt-8 border-t border-hairline pt-6">
              <div ref={successRef} tabIndex={-1} aria-live="polite" className="text-[1rem] leading-[1.7] text-forest outline-none">{state.message}</div>
              <button type="button" onClick={() => setOpen(false)} className="mt-6 inline-flex min-h-12 items-center justify-center bg-forest px-7 text-[1rem] font-medium text-ivory hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas">Close</button>
            </div>
          ) : (
            <form ref={formRef} action={formAction} onSubmit={handleSubmit} onChange={() => setDirty(true)} className="mt-8 grid gap-5" noValidate>
              <input type="hidden" name="slug" value={staySlug} />
              <div className="absolute -left-[9999px]" aria-hidden="true"><label>Company <input name="company" tabIndex={-1} autoComplete="off" /></label></div>

              {submitted && errorIds.length > 0 && (
                <div role="alert" className="border border-accent/40 bg-canvas px-4 py-3 text-[0.9375rem] leading-[1.6] text-accent-ink">
                  <p className="font-medium">Please fix the following:</p>
                  <ul className="mt-2 list-disc pl-5">{errorIds.map((k) => <li key={k}>{errors[k as keyof Errors]}</li>)}</ul>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="enquiry-name" className={labelBase}>Name <span className="text-muted">(required)</span></label>
                  <input id="enquiry-name" name="name" required autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "enquiry-name-error" : undefined} className={fieldClass("name")} />
                  {errors.name && <p id="enquiry-name-error" className={errText}>{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="enquiry-email" className={labelBase}>Email <span className="text-muted">(required)</span></label>
                  <input id="enquiry-email" name="email" type="email" required autoComplete="email" inputMode="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "enquiry-email-error" : undefined} className={fieldClass("email")} />
                  {errors.email && <p id="enquiry-email-error" className={errText}>{errors.email}</p>}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="enquiry-from" className={labelBase}>Check-in</label>
                  <input id="enquiry-from" name="from" type="date" min={minFrom} value={from} onChange={(e) => { setFrom(e.target.value); if (to && e.target.value && to <= e.target.value) setTo(""); }} className={fieldClass("from")} />
                  {seasonWarning(from) && <p className={hint}>{seasonWarning(from)}</p>}
                </div>
                <div>
                  <label htmlFor="enquiry-to" className={labelBase}>Check-out</label>
                  <input id="enquiry-to" name="to" type="date" min={minTo || undefined} value={to} onChange={(e) => setTo(e.target.value)} aria-invalid={!!errors.to} aria-describedby={errors.to ? "enquiry-to-error" : undefined} className={fieldClass("to")} />
                  {errors.to && <p id="enquiry-to-error" className={errText}>{errors.to}</p>}
                  {seasonWarning(to) && <p className={hint}>{seasonWarning(to)}</p>}
                </div>
              </div>

              <div>
                <span id="enquiry-guests-label" className={labelBase}>Guests <span className="text-muted">(max {maxGuests})</span></span>
                <div className="mt-2 flex h-12 items-center gap-2">
                  <button type="button" aria-label="Decrease guests" onClick={() => setGuests((g) => Math.max(1, g - 1))} disabled={guests <= 1} className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-hairline text-forest hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest disabled:text-muted">−</button>
                  <input id="enquiry-guests" name="guests" type="number" min={1} max={maxGuests} value={guests} onChange={(e) => { const n = Number(e.target.value); if (Number.isFinite(n)) setGuests(Math.min(maxGuests, Math.max(1, n))); }} inputMode="numeric" aria-labelledby="enquiry-guests-label" aria-describedby="enquiry-guests-help" className="h-11 w-full min-w-0 border border-hairline bg-canvas px-3 text-center text-[1rem] text-forest outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none focus-visible:ring-2 focus-visible:ring-forest" />
                  <button type="button" aria-label="Increase guests" onClick={() => setGuests((g) => Math.min(maxGuests, g + 1))} disabled={guests >= maxGuests} className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-hairline text-forest hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest disabled:text-muted">+</button>
                </div>
                <p id="enquiry-guests-help" className={hint}>Up to {maxGuests} guests for this house.</p>
              </div>

              <div>
                <label htmlFor="enquiry-message" className={labelBase}>Message <span className="text-muted">(required)</span></label>
                <textarea id="enquiry-message" name="message" required minLength={10} rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? "enquiry-message-error enquiry-message-help" : "enquiry-message-help"} className="mt-2 w-full resize-y border border-hairline bg-canvas px-3 py-3 text-[1rem] leading-[1.7] text-forest outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas" placeholder="Tell the host a little about your plans." />
                <p id="enquiry-message-help" className={hint}>A few details about your dates and plans help the host reply.</p>
                {errors.message && <p id="enquiry-message-error" className={errText}>{errors.message}</p>}
              </div>

              <p aria-live="polite" className={`min-h-6 text-[0.9375rem] leading-[1.6] ${state.status === "error" ? "text-accent-ink" : "text-muted"}`}>
                {state.status === "error" ? state.message : "No payment is taken. Your request is sent by email."}
              </p>

              <div className="flex flex-wrap items-center gap-4 border-t border-hairline pt-5">
                <button type="submit" disabled={pending} className="inline-flex min-h-12 items-center justify-center gap-3 bg-forest px-7 text-[1rem] font-medium text-ivory transition-colors hover:bg-forest-deep disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas">
                  {pending ? "Sending request…" : "Send request"}
                </button>
                <button type="button" onClick={requestClose} className="inline-flex min-h-12 items-center px-3 text-[0.9375rem] text-forest underline underline-offset-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas">Cancel</button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </div>
  );
}
