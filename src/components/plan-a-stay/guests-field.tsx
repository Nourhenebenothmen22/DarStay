"use client";

import { useId, useState } from "react";

type GuestsFieldProps = {
  name: string;
  defaultValue: number;
  min: number;
  max: number;
};

export function GuestsField({ name, defaultValue, min, max }: GuestsFieldProps) {
  const id = useId();
  const [value, setValue] = useState(defaultValue);

  function clamp(n: number) {
    return Math.min(max, Math.max(min, n));
  }

  return (
    <div className="mt-2 flex h-14 items-center gap-2">
      <button
        type="button"
        aria-label="Decrease guests"
        onClick={() => setValue((v) => clamp(v - 1))}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-hairline text-forest transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:text-muted"
        disabled={value <= min}
      >
        <span aria-hidden="true" className="text-[1.125rem] leading-none">−</span>
      </button>
      <input
        id={id}
        name={name}
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          const next = Number(e.target.value);
          if (Number.isFinite(next)) setValue(clamp(next));
        }}
        inputMode="numeric"
        className="h-11 w-full min-w-0 appearance-none bg-transparent text-center text-[1rem] leading-[1.5] text-forest outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        aria-label="Guests"
      />
      <button
        type="button"
        aria-label="Increase guests"
        onClick={() => setValue((v) => clamp(v + 1))}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-hairline text-forest transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:text-muted"
        disabled={value >= max}
      >
        <span aria-hidden="true" className="text-[1.125rem] leading-none">+</span>
      </button>
    </div>
  );
}
