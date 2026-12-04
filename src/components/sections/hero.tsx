import Image from "next/image";
import { Container } from "@/components/layout/container";
import { PlanStayBar } from "@/components/sections/plan-stay-bar";
import { HeroBackdrop } from "@/components/sections/hero-backdrop";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative pt-5 lg:pt-6">
      <div className="relative overflow-hidden">
        <HeroBackdrop />
        <Container className="relative z-10 pb-10 lg:pb-16">
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <p className="flex items-center gap-3 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-accent-ink">
                <span aria-hidden="true" className="h-px w-8 bg-accent" />
                Mediterranean stays
              </p>

              <h1
                id="hero-title"
                className="mt-5 font-display text-display-hero tracking-[-0.025em] text-forest"
              >
                <span className="block">Find a place</span>
                <span className="block">that feels</span>
                <span className="block">like yours.</span>
              </h1>

              <p className="mt-6 max-w-[30rem] text-[1.125rem] leading-[1.75] text-ink">
                A small collection of houses chosen for their materials, their
                light and the slower pace of the places they sit in.
              </p>

              <a
                href="#collection"
                className="mt-8 inline-flex min-h-11 items-center gap-3 border-b border-forest pb-1 text-[1rem] font-medium text-forest transition-colors hover:text-accent-ink hover:border-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <span>See the collection</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-subtle sm:aspect-[4/3] lg:aspect-[5/4]">
                <Image
                  src="/images/hero/courtyard.jpg"
                  alt="Sunlit courtyard of a whitewashed Mediterranean house, with arched openings, potted plants and a table set in the shade."
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container className="relative z-20 mt-[clamp(1.5rem,4vw,3rem)] lg:-mt-10">
        <PlanStayBar />
      </Container>
    </section>
  );
}
