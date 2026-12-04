"use client";

import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type MouseEvent } from "react";

type Props = { fromName: string; toName: string };

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const fmtLong = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const monthFmt = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });

function iso(d: Date) { return d.toISOString().slice(0, 10); }
function parse(v: string) { const d = new Date(v + "T00:00:00"); return Number.isNaN(d.getTime()) ? null : d; }
function startOfMonth(d: Date) { return new Date(d.getFullYear(), d.getMonth(), 1); }
function addMonths(d: Date, n: number) { return new Date(d.getFullYear(), d.getMonth() + n, 1); }
function daysInMonth(d: Date) { return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); }

function getToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

const subscribeNoop = () => () => {};

export function DateRangeField({ fromName, toName }: Props) {
  const id = useId();
  const popId = `${id}-pop`;
  const popRef = useRef<HTMLDivElement>(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const [view, setView] = useState<Date>(() => startOfMonth(new Date(2026, 0, 1)));
  const [today, setToday] = useState<Date>(() => new Date(2026, 0, 1));

  function openPopover(e: MouseEvent<HTMLButtonElement>) {
    const pop = popRef.current;
    if (!pop) return;
    if (pop.matches(":popover-open")) { pop.hidePopover?.(); return; }
    const t = getToday();
    setToday(t);
    setView((v) => (v.getFullYear() === 2026 && v.getMonth() === 0 ? startOfMonth(t) : v));
    const r = e.currentTarget.getBoundingClientRect();
    const width = Math.min(672, window.innerWidth - 16);
    pop.style.margin = "0";
    pop.style.position = "fixed";
    pop.style.top = `${Math.min(r.bottom + 8, window.innerHeight - 440)}px`;
    pop.style.left = `${Math.max(8, Math.min(r.left, window.innerWidth - width - 8))}px`;
    pop.showPopover?.();
  }

  function pick(day: Date) {
    const v = iso(day);
    if (!from || (from && to)) { setFrom(v); setTo(""); return; }
    if (v <= from) { setFrom(v); setTo(""); return; }
    setTo(v);
    popRef.current?.hidePopover?.();
  }

  function onDayKey(e: KeyboardEvent<HTMLButtonElement>, day: Date) {
    const map: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -7, ArrowDown: 7 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = new Date(day);
    next.setDate(next.getDate() + map[e.key]);
    const el = popRef.current?.querySelector<HTMLButtonElement>(`[data-day="${iso(next)}"]`);
    if (el) el.focus();
    else {
      setView(startOfMonth(next));
      setTimeout(() => popRef.current?.querySelector<HTMLButtonElement>(`[data-day="${iso(next)}"]`)?.focus(), 0);
    }
  }

  const label = from && to ? `${fmt.format(parse(from)!)} → ${fmt.format(parse(to)!)}` : from ? `${fmt.format(parse(from)!)} → Check-out` : "Add dates";

  function renderMonth(offset: number) {
    const month = addMonths(view, offset);
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const pad = (first.getDay() + 6) % 7;
    const total = daysInMonth(month);
    const cells: (Date | null)[] = Array(pad).fill(null).concat(Array.from({ length: total }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)));
    return (
      <div className="min-w-0">
        <p className="mb-3 text-center text-[0.875rem] font-medium text-forest">{monthFmt.format(month)}</p>
        <div className="grid grid-cols-7 gap-1 text-center text-[0.6875rem] uppercase tracking-[0.06em] text-muted">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d} className="py-1">{d}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1" role="grid">
          {cells.map((day, i) => {
            if (!day) return <span key={`e-${i}`} />;
            const v = iso(day);
            const past = day < today;
            const isFrom = from === v;
            const isTo = to === v;
            const inRange = from && to && v > from && v < to;
            return (
              <button key={v} type="button" role="gridcell" data-day={v} aria-label={fmtLong.format(day)}
                aria-selected={isFrom || isTo} disabled={past} onClick={() => pick(day)} onKeyDown={(e) => onDayKey(e, day)}
                className={`h-9 w-full text-[0.875rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-1 disabled:text-hairline disabled:line-through ${
                  isFrom || isTo ? "bg-forest text-ivory" : inRange ? "bg-forest/10 text-forest" : "text-forest hover:bg-surface-subtle"
                }`}>
                {day.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (!mounted) {
    return (
      <div className="mt-2 grid h-14 grid-cols-2 gap-3">
        <label className="flex min-w-0 flex-col justify-center">
          <span className="sr-only">Check-in</span>
          <input type="date" name={fromName} className="h-10 w-full min-w-0 bg-transparent text-[1rem] text-forest outline-none" />
        </label>
        <label className="flex min-w-0 flex-col justify-center border-l border-hairline pl-3">
          <span className="sr-only">Check-out</span>
          <input type="date" name={toName} className="h-10 w-full min-w-0 bg-transparent text-[1rem] text-forest outline-none" />
        </label>
      </div>
    );
  }

  return (
    <div className="mt-2">
      <input type="hidden" name={fromName} value={from} />
      <input type="hidden" name={toName} value={to} />
      <button type="button" aria-label="Choose dates" aria-haspopup="dialog" onClick={openPopover}
        className="flex h-14 w-full items-center justify-between gap-3 pr-1 text-left text-[1rem] text-forest outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas">
        <span className={from ? "text-forest" : "text-muted"}>{label}</span>
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0 text-forest"><path d="M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /></svg>
      </button>
      <div id={popId} ref={popRef} popover="auto" aria-label="Choose stay dates" className="m-0 w-[min(42rem,calc(100vw-2rem))] border border-hairline bg-canvas p-4 text-ink">
        <div className="mb-4 flex items-center justify-between gap-3">
          <button type="button" aria-label="Previous month" onClick={() => setView((v) => addMonths(v, -1))} className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-forest hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">←</button>
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-muted">Select dates</p>
          <button type="button" aria-label="Next month" onClick={() => setView((v) => addMonths(v, 1))} className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-forest hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">→</button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {renderMonth(0)}
          <div className="hidden sm:block">{renderMonth(1)}</div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-hairline pt-3">
          <p className="text-[0.875rem] text-muted">{from && to ? "1 night minimum." : "Choose a check-in, then a check-out."}</p>
          <button type="button" onClick={() => { setFrom(""); setTo(""); }} className="min-h-11 px-2 text-[0.875rem] text-forest underline underline-offset-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">Clear dates</button>
        </div>
      </div>
    </div>
  );
}
