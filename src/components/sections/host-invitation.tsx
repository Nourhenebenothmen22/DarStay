import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";

export function HostInvitation() {
  return (
    <Section id="hosts" labelledBy="hosts-title">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-12 lg:gap-16">
          <div className="md:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-subtle">
              <Image
                src="/images/editorial/host-table.jpg"
                alt="Olives and a bowl of olive oil on a worn wooden table."
                fill
                sizes="(min-width: 768px) 42vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="md:col-start-6 md:col-span-6">
            <p className="text-eyebrow font-semibold text-accent-ink uppercase">
              For hosts
            </p>
            <h2
              id="hosts-title"
              className="mt-3 font-display text-heading-l leading-tight text-forest"
            >
              Have a place with a point of view?
            </h2>
            <p className="mt-5 max-w-lg text-body text-ink">
              We look for houses that are loved rather than staged: original
              details, a sense of the region, and rooms that work for real
              holidays.
            </p>

            <ButtonLink
              href="#why"
              variant="secondary"
              size="lg"
              className="mt-8 group"
            >
              See what we look for
              <ArrowUpRight
                aria-hidden="true"
                size={17}
                strokeWidth={1.75}
                className="transition-transform duration-300 motion-safe:transition-none group-hover:translate-x-1"
              />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
