import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";

const steps = [
  {
    title: "Start with a place",
    body: "Search by region, or use the destination links to see what we have in Tuscany, the Cyclades, Andalusia or Puglia.",
  },
  {
    title: "Match the party",
    body: "Filter by stay type and by how many people are travelling. Every house lists the number it comfortably sleeps.",
  },
  {
    title: "Read the house note",
    body: "Open the note on any stay for the detail that matters: the courtyard, the shade, the walk into town. Dates only build a trip summary.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" labelledBy="how-title">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-eyebrow font-semibold text-accent-ink uppercase">
              How it works
            </p>
            <h2
              id="how-title"
              className="mt-3 font-display text-display-m leading-tight text-forest"
            >
              From browsing to a place that feels right
            </h2>
          </div>
          <p className="max-w-[45ch] text-body text-muted lg:col-span-5 lg:justify-self-start">
            {steps.length} quiet steps. No account, no urgency, no invented
            availability — just a small collection you can read at your own
            pace.
          </p>
        </div>

        <ol className="mt-12 grid gap-10 sm:grid-cols-3 lg:mt-16 lg:gap-12">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-border-strong pt-5">
              <p className="font-display text-heading-l text-forest/70">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-heading-m leading-tight text-forest">
                {step.title}
              </h3>
              <p className="mt-3 text-body-s text-muted">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-start gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-body-s text-muted">
            DarStay is a front-end design showcase. There is no booking flow and
            no enquiry form, and no availability is checked.
          </p>
          <ButtonLink
            href="#collection"
            variant="primary"
            size="md"
            className="w-full sm:w-auto"
          >
            Explore the collection
            <ArrowRight aria-hidden="true" size={16} strokeWidth={1.75} />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
