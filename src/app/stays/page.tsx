import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { stays, stayTypeLabels } from "@/content/stays";
import { rankStays, parsePartySize } from "@/lib/plan-stay";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function str(v: string | string[] | undefined): string | undefined {
  return typeof v === "string" && v ? v : undefined;
}

function formatDate(value?: string) {
  if (!value) return null;
  const d = new Date(value + "T00:00:00");
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);
}

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const sp = await searchParams;
  const filtered = Boolean(str(sp.where) || str(sp.guests) || str(sp.from) || str(sp.to));
  return {
    title: "Stays | DarStay",
    description: "Browse the DarStay collection and find a house that fits your plans.",
    robots: filtered ? { index: false, follow: true } : { index: true, follow: true },
    ...(filtered ? { alternates: { canonical: "/stays" } } : {}),
  };
}

export default function StaysPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="pb-[clamp(4rem,8vw,7rem)] pt-8 lg:pt-12">
      <Container>
        <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-accent-ink">The collection</p>
        <Suspense fallback={<p className="mt-6 text-[0.9375rem] text-muted">Loading stays…</p>}>
          <StaysResults searchParams={searchParams} />
        </Suspense>
      </Container>
    </div>
  );
}

async function StaysResults({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const where = str(sp.where);
  const guests = parsePartySize(str(sp.guests) ?? null);
  const from = str(sp.from);
  const to = str(sp.to);
  const hasFilters = Boolean(where || str(sp.guests) || from || to);
  const { matches, others } = rankStays({ where, guests: str(sp.guests) ? guests : undefined, from, to });

  const parts = [`${matches.length} ${matches.length === 1 ? "house" : "houses"}`];
  if (str(sp.guests)) parts.push(`${guests} ${guests === 1 ? "guest" : "guests"}`);
  if (where) parts.push(where);
  const fromLabel = formatDate(from);
  const toLabel = formatDate(to);
  if (fromLabel && toLabel) parts.push(`${fromLabel} to ${toLabel}`);
  else if (fromLabel) parts.push(`From ${fromLabel}`);

  const show = hasFilters ? matches : stays.map((stay) => ({ stay, reason: `${stay.region} · Sleeps ${stay.sleeps}`, fits: true }));

  return (
    <>
        <h1 className="mt-4 max-w-[12ch] font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] tracking-[-0.02em] text-forest">
          {hasFilters ? "Your search" : "All stays"}
        </h1>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-hairline pb-6 text-[0.9375rem] text-muted">
          <p className="text-ink">{parts.join(" · ")}</p>
          <Link href="/#plan-stay-heading" className="inline-flex min-h-11 items-center text-forest underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">Change search</Link>
          {hasFilters && <Link href="/stays" className="inline-flex min-h-11 items-center text-forest underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">Clear</Link>}
        </div>

        {show.length === 0 ? (
          <div className="border-b border-hairline py-16">
            <p className="max-w-[36ch] text-[1.125rem] leading-[1.7] text-ink">No houses match this search exactly.</p>
            <Link href="/stays" className="mt-6 inline-flex min-h-11 items-center gap-2 text-[1rem] text-forest underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">
              <span aria-hidden="true">←</span><span>See all stays</span>
            </Link>
          </div>
        ) : (
          <ul className="list-none p-0">
            {show.map(({ stay, reason }, index) => {
              const q = new URLSearchParams();
              if (where) q.set("where", where);
              if (str(sp.guests)) q.set("guests", String(guests));
              if (from) q.set("from", from);
              if (to) q.set("to", to);
              const href = `/stays/${stay.slug}${q.toString() ? `?${q.toString()}` : ""}`;
              return (
                <li key={stay.id} className="border-b border-hairline py-8 lg:py-10">
                  <article className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:grid-cols-12 lg:items-end lg:gap-8">
                    <Link href={href} className="group relative block aspect-[4/3] overflow-hidden bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 lg:col-span-5">
                      <Image src={stay.image.src} alt={stay.image.alt} fill sizes="(min-width: 1024px) 38vw, (min-width: 640px) 42vw, 100vw" className="object-cover transition-transform duration-[500ms] ease-out motion-reduce:transition-none group-hover:scale-[1.02]" style={{ objectPosition: stay.image.position ?? "center center" }} />
                    </Link>
                    <div className="min-w-0 lg:col-span-6 lg:col-start-7">
                      <p className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-accent-ink">{stayTypeLabels[stay.type]} · {stay.region}</p>
                      <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.1] tracking-[-0.015em] text-forest">
                        <Link href={href} className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-forest/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">{stay.name}</Link>
                      </h2>
                      <p className="mt-3 max-w-[34ch] text-[1rem] leading-[1.7] text-muted">{stay.summary}</p>
                      <p className="mt-4 text-[0.9375rem] leading-[1.6] text-ink">{reason}</p>
                      <Link href={href} className="mt-5 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-forest underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">
                        <span>View the house</span><span aria-hidden="true">→</span>
                      </Link>
                    </div>
                    <p aria-hidden="true" className="hidden font-display text-[4rem] leading-none text-forest/10 lg:col-span-1 lg:col-start-12 lg:block lg:self-start lg:justify-self-end">{String(index + 1).padStart(2, "0")}</p>
                  </article>
                </li>
              );
            })}
          </ul>
        )}

        {hasFilters && others.length > 0 && (
          <div className="mt-14 lg:mt-20">
            <div className="border-b border-hairline pb-5">
              <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-muted">Other houses</p>
              <p className="mt-3 max-w-[40rem] text-[1rem] leading-[1.7] text-muted">These do not match every part of your search, but they may still be worth a look.</p>
            </div>
            <ul className="list-none p-0">
              {others.map(({ stay, reason }) => {
                const q = new URLSearchParams();
                if (where) q.set("where", where);
                if (str(sp.guests)) q.set("guests", String(guests));
                if (from) q.set("from", from);
                if (to) q.set("to", to);
                const href = `/stays/${stay.slug}${q.toString() ? `?${q.toString()}` : ""}`;
                return (
                  <li key={stay.id} className="border-b border-hairline py-6">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <p className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-muted">{stay.region} · Sleeps {stay.sleeps}</p>
                        <h3 className="mt-2 font-display text-[1.75rem] leading-[1.1] text-forest">
                          <Link href={href} className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-forest/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">{stay.name}</Link>
                        </h3>
                        <p className="mt-2 text-[0.9375rem] text-muted">{reason}</p>
                      </div>
                      <Link href={href} className="inline-flex min-h-11 shrink-0 items-center gap-2 text-[0.9375rem] text-forest underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">View the house <span aria-hidden="true">→</span></Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
    </>
  );
}