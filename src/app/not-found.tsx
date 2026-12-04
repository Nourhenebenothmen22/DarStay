import Link from "next/link";
import { Container } from "@/components/layout/container";

export default function NotFound() {
  return (
    <Container className="py-[clamp(5rem,10vw,9rem)]">
      <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-accent-ink">
        404
      </p>
      <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1] tracking-[-0.02em] text-forest">
        This page isn’t here.
      </h1>
      <p className="mt-6 max-w-[36ch] text-[1.125rem] leading-[1.7] text-muted">
        The page may have moved, or the address may be mistyped.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-11 items-center gap-2 py-2 text-[1rem] text-forest underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
      >
        <span aria-hidden="true">←</span>
        <span>Back home</span>
      </Link>
    </Container>
  );
}
