import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { stays, stayTypeLabels } from "@/content/stays";

export function Collection() {
  return (
    <section
      id="collection"
      aria-labelledby="collection-title"
      className="py-[clamp(4rem,8vw,7rem)]"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-accent-ink">
              The collection
            </p>
            <h2
              id="collection-title"
              className="mt-4 max-w-[14ch] font-display text-[clamp(2.5rem,6vw+1rem,6rem)] leading-[1.02] tracking-[-0.02em] text-forest"
            >
              Stays with a sense of place
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[52ch] text-[1.125rem] leading-[1.7] text-ink">
              A small collection of houses chosen for their materials, their
              light and the slower pace of the places they sit in.
            </p>
            <p className="mt-5 max-w-[34rem] border-l border-accent ps-3 text-[0.9375rem] leading-[1.6] text-muted">
              A design showcase. The stays are illustrative and nothing here is
              bookable.
            </p>
          </div>
        </div>

        <ul className="mt-[clamp(3rem,6vw,5rem)] list-none p-0">
          {stays.map((stay, index) => {
            const number = String(index + 1).padStart(2, "0");
            const reverse = index % 2 === 1;
            const aspect = reverse ? "aspect-[3/2]" : "aspect-[4/5]";

            return (
              <li
                key={stay.id}
                className="border-t border-hairline py-[clamp(2.5rem,6vw,5rem)] first:pt-0 last:pb-0"
              >
                <article
                  id={stay.id}
                  className="group grid min-w-0 gap-6 lg:grid-cols-12 lg:items-end lg:gap-8"
                >
                  <div
                    className={[
                      "min-w-0",
                      reverse
                        ? "lg:order-2 lg:col-span-7 lg:col-start-6"
                        : "lg:order-1 lg:col-span-7 lg:col-start-1",
                    ].join(" ")}
                  >
                    <div className={`relative ${aspect} overflow-hidden bg-surface-subtle`}>
                      <Image
                        src={stay.image.src}
                        alt={stay.image.alt}
                        fill
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className="object-cover transition-transform duration-[600ms] ease-out motion-reduce:transition-none group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>

                  <div
                    className={[
                      "group min-w-0",
                      reverse
                        ? "lg:order-1 lg:col-span-4 lg:col-start-1"
                        : "lg:order-2 lg:col-span-4 lg:col-start-9",
                    ].join(" ")}
                  >
                    <p
                      aria-hidden="true"
                      className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] text-forest/15"
                    >
                      {number}
                    </p>
                    <p className="mt-4 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-accent-ink">
                      {stayTypeLabels[stay.type]} · Sleeps {stay.sleeps}
                    </p>
                    <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-[-0.015em] text-forest">
                      <Link
                        href={`/stays/${stay.slug}`}
                        className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-300 group-hover:decoration-forest/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                      >
                        {stay.name}
                      </Link>
                    </h3>
                    <p className="mt-3 text-[0.9375rem] leading-[1.6] text-muted">
                      {stay.region}, {stay.country}
                    </p>
                    <p className="mt-5 max-w-[34ch] text-[1.0625rem] leading-[1.7] text-ink">
                      {stay.description}
                    </p>

                    <Link
                      href={`/stays/${stay.slug}`}
                      className="mt-5 inline-flex min-h-11 items-center gap-2 py-2 text-[0.9375rem] font-medium text-forest underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] transition-colors hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                    >
                      <span>View the house</span>
                      <span aria-hidden="true">→</span>
                    </Link>

                    <details className="group/note mt-2 border-t border-hairline pt-4">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-[0.9375rem] font-medium text-forest underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] transition-colors hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas [&::-webkit-details-marker]:hidden">
                        <span>Read the house note</span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-open/note:rotate-45"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </summary>
                      <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none group-open/note:grid-rows-[1fr]">
                        <div className="overflow-hidden">
                          <p className="pt-4 text-[1rem] leading-[1.75] text-muted">
                            {stay.summary}
                          </p>
                        </div>
                      </div>
                    </details>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
