import { getMonths, getRegions, getPartySizeOptions } from "@/lib/plan-stay";

const fieldClassName =
  "group relative flex min-w-0 flex-col justify-end bg-canvas px-4 py-3 focus-within:z-10 sm:px-5";

const controlClassName =
  "mt-2 h-14 w-full min-w-0 appearance-none bg-transparent pr-8 text-[1rem] leading-[1.5] text-forest outline-none";

const chevronStyle = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23183d35' stroke-width='1.5'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 0.25rem center",
} as const;

export function PlanStayBar() {
  const regions = getRegions();
  const partySizes = getPartySizeOptions();
  const months = getMonths();
  const defaultMonth = months.includes("June") ? "June" : (months[0] ?? "June");
  const defaultParty = partySizes[1]?.value ?? partySizes[0]?.value ?? "2";

  return (
    <div>
      <h2 id="plan-stay-heading" className="sr-only">
        Plan a stay
      </h2>
      <form
        action="/plan"
        method="get"
        aria-labelledby="plan-stay-heading"
        className="border border-hairline bg-canvas"
      >
        <div className="grid gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,0.9fr)_auto]">
          <div className={fieldClassName}>
            <label
              htmlFor="plan-region"
              className="block text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-muted"
            >
              Where
            </label>
            <select
              id="plan-region"
              name="region"
              defaultValue="all"
              className={controlClassName}
              style={chevronStyle}
            >
              <option value="all">Anywhere</option>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-accent opacity-0 transition-opacity duration-150 group-focus-within:opacity-100"
            />
          </div>

          <div className={fieldClassName}>
            <label
              htmlFor="plan-month"
              className="block text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-muted"
            >
              Dates
            </label>
            <select
              id="plan-month"
              name="month"
              defaultValue={defaultMonth}
              className={controlClassName}
              style={chevronStyle}
            >
              {months.map((month) => (
                <option key={month} value={month}>
                  {month}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-accent opacity-0 transition-opacity duration-150 group-focus-within:opacity-100"
            />
          </div>

          <div className={fieldClassName}>
            <label
              htmlFor="plan-party"
              className="block text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-muted"
            >
              Guests
            </label>
            <select
              id="plan-party"
              name="party"
              defaultValue={defaultParty}
              className={controlClassName}
              style={chevronStyle}
            >
              {partySizes.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-accent opacity-0 transition-opacity duration-150 group-focus-within:opacity-100"
            />
          </div>

          <div className="flex bg-canvas p-3 sm:p-4 lg:p-0">
            <button
              type="submit"
              className="group inline-flex min-h-14 w-full items-center justify-center gap-3 bg-forest px-8 text-[1rem] font-medium text-ivory transition-colors duration-200 hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas lg:h-full lg:min-w-[12.5rem]"
            >
              <span>Search stays</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-1"
              >
                →
              </span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
