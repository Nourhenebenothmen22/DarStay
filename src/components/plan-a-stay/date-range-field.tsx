"use client";

import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type MouseEvent } from "react";

type Props = { fromName: string; toName: string };

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const fmtLong = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const monthFmt = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });
const iso = (d: Date) => d.toISOString().slice(0, 10);
const parse = (v: string) => { const d = new Date(v + "T00:00:00"); return Number.isNaN(d.getTime()) ? null : d; };
const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const daysInMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
const sameMonth = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
const nightsBetween = (a: string, b: string) => Math.round((+parse(b)! - +parse(a)!) / 86400000);
const getToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const subscribeNoop = () => () => {};

export function DateRangeField({ fromName, toName }: Props) {
  const id = useId();
  const popRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [hover, setHover] = useState("");
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const [view, setView] = useState<Date>(() => startOfMonth(new Date(2026, 0, 1)));
  const [today, setToday] = useState<Date>(() => new Date(2026, 0, 1));

  function close() { popRef.current?.hidePopover?.(); triggerRef.current?.focus(); }
  function openPopover(e: MouseEvent<HTMLButtonElement>) {
    const pop = popRef.current; if (!pop) return;
    if (pop.matches(":popover-open")) { close(); return; }
    const t = getToday(); setToday(t);
    const start = from ? parse(from) : null;
    const initial = start && start >= startOfMonth(t) ? startOfMonth(start) : startOfMonth(t);
    setView(initial);
    const r = e.currentTarget.getBoundingClientRect();
    const width = Math.min(384, window.innerWidth - 32);
    const left = Math.min(Math.max(16, r.left), window.innerWidth - width - 16);
    pop.style.cssText = `margin:0;position:fixed;top:${Math.min(r.bottom + 8, window.innerHeight - 460)}px;left:${left}px;width:min(24rem,calc(100vw - 2rem));max-width:calc(100vw - 2rem);`;
    pop.showPopover?.();
  }
  function pick(day: Date) {
    const v = iso(day);
    if (!from || (from && to)) { setFrom(v); setTo(""); setHover(""); return; }
    if (v <= from) { setFrom(v); setTo(""); setHover(""); return; }
    setTo(v); setHover(""); close();
  }
  function onDayKey(e: KeyboardEvent<HTMLButtonElement>, day: Date) {
    const map: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -7, ArrowDown: 7, PageDown: 30, PageUp: -30 };
    if (e.key === "Home") { e.preventDefault(); focusDay(new Date(day.getFullYear(), day.getMonth(), day.getDate() - ((day.getDay() + 6) % 7))); return; }
    if (e.key === "End") { e.preventDefault(); focusDay(new Date(day.getFullYear(), day.getMonth(), day.getDate() + (6 - ((day.getDay() + 6) % 7)))); return; }
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = new Date(day); next.setDate(next.getDate() + map[e.key]);
    focusDay(next);
  }
  function focusDay(next: Date) {
    if (startOfMonth(next) < startOfMonth(today)) return;
    const key = iso(next);
    const el = popRef.current?.querySelector<HTMLButtonElement>(`[data-day="${key}"]`);
    if (el) { el.focus(); return; }
    setView(startOfMonth(next));
    requestAnimationFrame(() => popRef.current?.querySelector<HTMLButtonElement>(`[data-day="${key}"]`)?.focus());
  }

  const nights = from && to ? nightsBetween(from, to) : 0;
  const label = from && to ? `${fmt.format(parse(from)!)} → ${fmt.format(parse(to)!)} · ${nights} ${nights === 1 ? "night" : "nights"}` : from ? `${fmt.format(parse(from)!)} → Check-out` : "Add dates";
  const prevDisabled = sameMonth(view, today);
  const previewEnd = !to && from && hover && hover > from ? hover : "";

  function renderMonth() {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const pad = (first.getDay() + 6) % 7;
    const total = daysInMonth(view);
    const cells: (Date | null)[] = Array(pad).fill(null).concat(Array.from({ length: total }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1)));
    return (
      <div>
        <div className="grid grid-cols-7 gap-1 text-center text-[0.75rem] uppercase tracking-[0.06em] text-muted">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d} className="py-2">{d}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1" role="grid">
          {cells.map((day, i) => {
            if (!day) return <span key={`e-${i}`} />;
            const v = iso(day); const past = day < today;
            const isToday = v === iso(today);
            const isFrom = from === v; const isTo = to === v;
            const end = to || previewEnd;
            const inRange = from && end && v > from && v < end;
            return (
              <button key={v} type="button" role="gridcell" data-day={v} aria-label={fmtLong.format(day)}
                aria-selected={isFrom || isTo} aria-disabled={past || undefined}
                onClick={() => { if (!past) pick(day); }} onKeyDown={(e) => onDayKey(e, day)}
                onMouseEnter={() => { if (!past && from && !to && v > from) setHover(v); }} onMouseLeave={() => setHover("")}
                className={`relative h-11 w-full text-[0.9375rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-1 ${
                  isFrom || isTo ? "bg-forest text-ivory" : inRange ? "bg-forest/10 text-forest" : past ? "text-muted/50" : "text-forest hover:outline hover:outline-1 hover:-outline-offset-1 hover:outline-hairline"
                } ${isToday && !isFrom && !isTo ? "underline decoration-accent decoration-1 underline-offset-[5px]" : ""}`}>{day.getDate()}</button>
            );
          })}
        </div>
      </div>
    );
  }

  if (!mounted) {
    return (
      <div className="mt-2 grid h-14 grid-cols-2 gap-3">
        <label className="flex min-w-0 flex-col justify-center"><span className="sr-only">Check-in</span><input type="date" name={fromName} className="h-10 w-full min-w-0 bg-transparent text-[1rem] text-forest outline-none" /></label>
        <label className="flex min-w-0 flex-col justify-center border-l border-hairline pl-3"><span className="sr-only">Check-out</span><input type="date" name={toName} className="h-10 w-full min-w-0 bg-transparent text-[1rem] text-forest outline-none" /></label>
      </div>
    );
  }

  return (
    <div className="mt-2">
      <input type="hidden" name={fromName} value={from} />
      <input type="hidden" name={toName} value={to} />
      <button ref={triggerRef} type="button" aria-label="Choose dates" aria-haspopup="dialog" onClick={openPopover}
        className="flex h-14 w-full items-center justify-between gap-3 pr-1 text-left text-[1rem] text-forest outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas">
        <span className={from ? "text-forest" : "text-muted"}>{label}</span>
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0 text-forest"><path d="M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /></svg>
      </button>
      <div id={`${id}-pop`} ref={popRef} popover="auto" aria-label="Choose stay dates" onToggle={(e) => { if ((e as unknown as { newState: string }).newState === "closed") { setHover(""); triggerRef.current?.focus(); } }}
        className="m-0 border border-hairline bg-canvas p-4 text-ink">
        <div className="mb-4 flex items-center justify-between gap-3">
          <button type="button" aria-label="Previous month" aria-disabled={prevDisabled} disabled={prevDisabled} onClick={() => { if (!prevDisabled) setView((v) => addMonths(v, -1)); }}
            className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-forest hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest disabled:opacity-40 disabled:hover:bg-transparent">←</button>
          <p aria-live="polite" className="text-center text-[1rem] font-medium text-forest">{monthFmt.format(view)}</p>
          <button type="button" aria-label="Next month" onClick={() => setView((v) => addMonths(v, 1))}
            className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-forest hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">→</button>
        </div>
        {renderMonth()}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-hairline pt-3">
          <p className="min-w-0 truncate text-[0.875rem] text-muted">{from && to ? `${nights} ${nights === 1 ? "night" : "nights"}` : "Pick check-in, then check-out."}</p>
          <button type="button" onClick={() => { setFrom(""); setTo(""); setHover(""); }} className="min-h-11 shrink-0 whitespace-nowrap px-2 text-[0.875rem] text-forest underline underline-offset-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">Clear dates</button>
        </div>
      </div>
    </div>
  );
}
