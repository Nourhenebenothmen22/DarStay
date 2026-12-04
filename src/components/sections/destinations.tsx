import Image from "next/image";
import { Container } from "@/components/layout/container";
import { destinations } from "@/content/destinations";
import { stays } from "@/content/stays";
import { pluralize } from "@/lib/format";

const layout = [
  { col: "lg:col-span-7", aspect: "aspect-[4/3] lg:aspect-[3/2]", sizes: "(min-width: 1024px) 58vw, 100vw" },
  { col: "lg:col-span-5", aspect: "aspect-[4/3] lg:aspect-[4/5]", sizes: "(min-width: 1024px) 40vw, 100vw" },
  { col: "lg:col-span-5", aspect: "aspect-[4/3] lg:aspect-[4/5]", sizes: "(min-width: 1024px) 40vw, 100vw" },
  { col: "lg:col-span-7", aspect: "aspect-[4/3] lg:aspect-[3/2]", sizes: "(min-width: 1024px) 58vw, 100vw" },
] as const;

export function Destinations() {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-title"
      className="bg-surface-subtle py-[clamp(4rem,8vw,7rem)]"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-accent-ink">
              Destinations
            </p>
            <h2
              id="destinations-title"
              className="mt-4 max-w-[12ch] font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] tracking-[-0.02em] text-forest"
            >
              Where to look next
            </h2>
          </div>
          <p className="max-w-[40ch] text-[1.0625rem] leading-[1.7] text-muted lg:col-span-5">
            {pluralize(destinations.length, "region")},{" "}
            {pluralize(stays.length, "house")}. Start with a landscape you want
            to wake up in.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12">
          {destinations.map((destination, index) => {
            const item = layout[index] ?? layout[0];
            return (
              <a
                key={destination.id}
                href="#collection"
                className={`group block min-w-0 ${item.col}`}
              >
                <figure className="min-w-0">
                  <div className={`relative overflow-hidden bg-surface ${item.aspect}`}>
                    <Image
                      src={destination.image.src}
                      alt={destination.image.alt}
                      fill
                      sizes={item.sizes}
                      className="object-cover transition-transform duration-[500ms] ease-out motion-reduce:transition-none group-hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="mt-4">
                    <p className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-accent-ink">
                      {destination.country}
                    </p>
                    <div className="mt-2 flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-[1.75rem] leading-[1.15] tracking-[-0.01em] text-forest underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-300 group-hover:decoration-forest/50">
                        {destination.name}
                      </h3>
                      <p className="shrink-0 text-[0.875rem] leading-[1.5] text-muted">
                        {destination.region}
                      </p>
                    </div>
                    <p className="mt-2 text-[1rem] leading-[1.65] text-ink">
                      {destination.note}
                    </p>
                    <p className="mt-3 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-forest underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] transition-colors group-hover:decoration-current">
                      <span>See the collection</span>
                      <span aria-hidden="true">→</span>
                    </p>
                  </figcaption>
                </figure>
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
