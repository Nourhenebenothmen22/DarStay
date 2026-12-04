import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

const principles = [
  {
    title: "Fewer houses, better chosen",
    body: "Each stay is here for a reason: original stonework, a courtyard that works in the heat, a view worth waking up for. We would rather show a handful of houses than fifty.",
  },
  {
    title: "Materials over mood boards",
    body: "Limewash, timber, linen, ceramic. The details should belong to the building and the region, not to a passing trend or a photograph taken for a brochure.",
  },
  {
    title: "Places you can settle into",
    body: "A long table, shade at the right hour, a kitchen you will actually use. The measure of a good stay is how quickly the day slows down.",
  },
];

export function WhyDarStay() {
  return (
    <Section id="why" labelledBy="why-title" tone="inverse">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 lg:items-start">
          {/* Header block: eyebrow, h2, intro — cols 1-4 */}
          <div className="lg:col-span-4">
            <p className="text-eyebrow font-semibold uppercase tracking-[0.12em] text-ivory/75">
              Why DarStay
            </p>
            <h2
              id="why-title"
              className="mt-4 max-w-[14ch] font-display text-display-m leading-tight text-ivory"
            >
              Character first. Always.
            </h2>
            <p className="mt-6 max-w-[32ch] text-body leading-[1.7] text-ivory/85">
              We are not trying to list every house by the sea. We are trying to
              find the ones you will still talk about a year later.
            </p>
          </div>

          {/* Three columns: cols 6-12 on desktop */}
          <div className="lg:col-span-7 lg:col-start-6">
            <ul className="grid list-none gap-8 p-0 sm:grid-cols-3 sm:gap-6 lg:gap-8">
              {principles.map((principle, index) => (
                <li key={principle.title} className="border-t border-ivory/25 pt-5">
                  <p
                    aria-hidden="true"
                    className="font-display text-[clamp(1.75rem,2.5vw,2.25rem)] leading-none text-accent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-display text-heading-m leading-tight text-ivory">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-body-s leading-[1.65] text-ivory/80">
                    {principle.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
