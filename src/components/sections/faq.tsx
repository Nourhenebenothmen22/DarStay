import { Container } from "@/components/layout/container";
import { site } from "@/content/site";

const faqs = [
  {
    question: "How are the stays chosen?",
    answer:
      "Each house is selected for character: materials, light, setting, and the feeling of being able to settle in. The collection is intentionally small.",
  },
  {
    question: "What does “showcase” mean?",
    answer:
      "DarStay is a design concept for a holiday-stay website. The stays are illustrative, with no prices, live availability, or confirmed bookings shown here.",
  },
  {
    question: "Can I book a stay here?",
    answer:
      "No. You can send an enquiry request to a host, but this is not a booking, payment, or availability confirmation. The host replies by email.",
  },
  {
    question: "How can someone become a host?",
    answer:
      "In a real version of DarStay, hosts would share houses with a strong sense of place. This showcase does not accept applications or collect details.",
  },
  {
    question: "Where do the photos come from?",
    answerHtml:
      "The images are from Unsplash and are used under the Unsplash License. Photographer credits are listed in the footer.",
  },
] as const;

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: "answer" in faq ? faq.answer : faq.answerHtml,
      },
    })),
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-[clamp(4rem,8vw,7rem)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-accent-ink">
              Questions
            </p>
            <h2 id="faq-title" className="mt-4 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-forest">
              A few things, clearly.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ul className="list-none border-t border-hairline p-0">
              {faqs.map((faq) => (
                <li key={faq.question} className="border-b border-hairline">
                  <details className="group">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.0625rem] leading-[1.5] text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </summary>
                    <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none group-open:grid-rows-[1fr]">
                      <div className="overflow-hidden">
                        <p className="max-w-[60ch] pb-6 text-[1.0625rem] leading-[1.75] text-muted">
                          {"answer" in faq ? faq.answer : (
                            <>
                              The images are from Unsplash and are used under the{" "}
                              <a href={site.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-forest underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">Unsplash License</a>.
                              {" "}Photographer credits are listed in Credits in the footer.
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
