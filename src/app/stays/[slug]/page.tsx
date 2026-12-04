import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { EnquiryDialog } from "@/components/stays/enquiry-dialog";
import { SeasonBar } from "@/components/stays/season-bar";
import { getStayBySlug, getStayNeighbors, stays, stayTypeLabels } from "@/content/stays";
import { siteUrl } from "@/lib/metadata";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stays.map((stay) => ({ slug: stay.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const stay = getStayBySlug(slug);
  if (!stay) return {};
  const title = `${stay.name} — ${stay.region} | ${site.name}`;
  const description = stay.summary;
  const image = { url: stay.image.src, width: stay.image.width, height: stay.image.height, alt: stay.image.alt };
  return {
    title: { absolute: title },
    description,
    ...(siteUrl ? { alternates: { canonical: `/stays/${stay.slug}` } } : {}),
    openGraph: {
      type: "article",
      title,
      description,
      ...(siteUrl ? { url: `${siteUrl}/stays/${stay.slug}` } : {}),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function StayPage({ params }: Props) {
  const { slug } = await params;
  const stay = getStayBySlug(slug);
  if (!stay) {
    return (
      <Container className="py-[clamp(5rem,10vw,9rem)]">
        <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-accent-ink">Not found</p>
        <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1] tracking-[-0.02em] text-forest">This stay isn&apos;t here.</h1>
        <p className="mt-6 max-w-[36ch] text-[1.125rem] leading-[1.7] text-muted">The page may have moved, or the name may be mistyped.</p>
        <Link href="/#collection" className="mt-8 inline-flex min-h-11 items-center gap-2 py-2 text-[1rem] text-forest underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">
          <span aria-hidden="true">←</span><span>Back to the collection</span>
        </Link>
      </Container>
    );
  }
  const neighbors = getStayNeighbors(stay.slug);
  const facts = [
    { label: "Sleeps", value: String(stay.sleeps) },
    { label: "Bedrooms", value: String(stay.bedrooms) },
    { label: "Bathrooms", value: String(stay.bathrooms) },
  ];

  return (
    <article className="pb-[clamp(4rem,8vw,7rem)] pt-6 lg:pt-8">
      <Container>
        <nav aria-label="Breadcrumb">
          <ol className="flex list-none flex-wrap items-center gap-2 p-0 text-[0.875rem] text-muted">
            <li><Link href="/#collection" className="underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] hover:text-forest hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">Collection</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-forest">{stay.name}</li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-accent-ink">
              {stay.region} · {stay.country}
            </p>
            <h1 className="mt-4 max-w-[15ch] font-display text-[clamp(2.5rem,6vw+1rem,6rem)] leading-[0.98] tracking-[-0.02em] text-forest [text-wrap:balance]">
              {stay.name}
            </h1>
            <p className="mt-6 max-w-[60ch] text-[1.125rem] leading-[1.75] text-ink [text-wrap:pretty]">
              {stay.summary}
            </p>
          </div>
          <p className="min-w-0 text-[0.9375rem] leading-[1.6] text-muted lg:col-span-4 lg:pb-1 lg:justify-self-end">
            {stayTypeLabels[stay.type]} · {stay.setting}
          </p>
        </div>
      </Container>

      <Container className="mt-8 lg:mt-10">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-subtle lg:aspect-[3/2]">
          <Image src={stay.image.src} alt={stay.image.alt} fill priority fetchPriority="high"
            sizes="(min-width: 1024px) 92vw, 100vw" className="object-cover"
            style={{ objectPosition: stay.image.position ?? "center center" }} />
        </div>
      </Container>

      <Container className="mt-12 lg:mt-16">
        <div className="grid gap-10 border-t border-hairline pt-8 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-4">
            <dl className="m-0">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-4 border-b border-hairline py-3 first:pt-0">
                  <dt className="text-[0.9375rem] leading-[1.5] text-muted">{fact.label}</dt>
                  <dd className="font-display text-[1.25rem] leading-none text-forest">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <SeasonBar season={stay.season} />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7 lg:col-start-6">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.01em] text-forest">
              The house note
            </h2>
            <div className="mt-6 max-w-[65ch]">
              {stay.notes.map((note, index) => (
                <p
                  key={note.slice(0, 24)}
                  className={index === 0
                    ? "text-[1.1875rem] leading-[1.8] text-ink"
                    : "mt-6 text-[1.0625rem] leading-[1.8] text-ink"}
                >
                  {note}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <Container className="mt-12 lg:mt-16">
        <Suspense fallback={null}>
          <EnquiryDialog
            staySlug={stay.slug}
            stayName={stay.name}
            staySeason={stay.season}
            maxGuests={stay.sleeps}
          />
        </Suspense>
      </Container>

      {neighbors && (
        <Container className="mt-14 lg:mt-20">
          <div className="grid gap-px border-y border-hairline bg-hairline sm:grid-cols-2">
            {[{ label: "Previous stay", stay: neighbors.prev }, { label: "Next stay", stay: neighbors.next }].map((item) => (
              <Link key={item.label} href={`/stays/${item.stay.slug}`}
                className="group block bg-canvas py-8 pr-6 transition-[padding-inline,background-color] duration-200 motion-reduce:transition-none hover:bg-surface-subtle hover:px-4 focus-visible:bg-surface-subtle focus-visible:px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas">
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-muted">{item.label}</p>
                <p className="mt-3 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] text-forest transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-2 group-focus-visible:translate-x-2">
                  {item.stay.name}
                </p>
                <p className="mt-2 text-[0.9375rem] text-muted">{item.stay.region}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/#collection" className="inline-flex min-h-11 items-center gap-2 py-2 text-[1rem] text-ink underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] hover:text-forest hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">
              <span aria-hidden="true">←</span><span>Back to the collection</span>
            </Link>
          </div>
        </Container>
      )}
    </article>
  );
}
