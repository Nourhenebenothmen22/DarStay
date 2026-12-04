import { MONTHS, isMonthInSeason } from "@/lib/plan-stay";

type Props = { season: string };

const initials = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"] as const;

export function SeasonBar({ season }: Props) {
  return (
    <div>
      <p className="text-[0.9375rem] leading-[1.5] text-muted">Season</p>
      <div role="img" aria-label={`Open ${season}`} className="mt-3 grid grid-cols-12 gap-1.5">
        {MONTHS.map((month, index) => {
          const open = isMonthInSeason(index, season);
          return (
            <span
              key={month}
              aria-hidden="true"
              className={`h-3 border ${open ? "border-forest bg-forest" : "border-hairline bg-canvas"}`}
            />
          );
        })}
      </div>
      <div aria-hidden="true" className="mt-2 grid grid-cols-12 gap-1.5 text-center text-[0.75rem] leading-none text-muted">
        {initials.map((initial, index) => (
          <span key={MONTHS[index]}>{initial}</span>
        ))}
      </div>
      <p className="mt-3 text-[0.9375rem] leading-[1.5] text-ink whitespace-nowrap">{season}</p>
    </div>
  );
}
