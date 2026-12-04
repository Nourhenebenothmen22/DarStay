import { Container } from "@/components/layout/container";
import { CreditsDialog } from "@/components/layout/credits-dialog";
import { site } from "@/content/site";

const footerLinkClass =
  "inline-flex min-h-11 items-center py-2 text-[1rem] leading-[1.5] text-ink underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] transition-colors hover:text-forest hover:decoration-current focus-visible:text-forest focus-visible:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

export function Footer() {
  return (
    <footer id="site-footer" className="border-t border-hairline bg-canvas">
      <Container className="pb-[clamp(1.5rem,4vw,3rem)] pt-[clamp(3rem,6vw,5rem)]">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand + tagline */}
          <div className="lg:col-span-5">
            <p className="font-display text-[2rem] leading-none text-forest">
              {site.name}
            </p>
            <p className="mt-4 max-w-[24rem] text-body leading-[1.65] text-muted">
              {site.tagline}
            </p>
            <p className="mt-6 max-w-[30rem] border-l border-accent ps-3 text-[0.9375rem] leading-[1.6] text-muted">
              A design showcase. Stays are illustrative. Enquiries are forwarded
              to hosts, but no booking or availability is confirmed here.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-8 min-[380px]:grid-cols-2 sm:gap-x-10 lg:col-span-7 lg:gap-x-8">
            <nav aria-label="Footer navigation">
              <h2 className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-forest">
                Explore
              </h2>
              <ul className="mt-4 list-none space-y-0 p-0">
                {site.nav.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={footerLinkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Practical links">
              <h2 className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-forest">
                Practical
              </h2>
              <ul className="mt-4 list-none space-y-0 p-0">
                <li>
                  <a href={site.hostCta.href} className={footerLinkClass}>
                    {site.hostCta.label}
                  </a>
                </li>
                <li>
                  <CreditsDialog />
                </li>
                <li>
                  <a
                    href={site.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={footerLinkClass}
                  >
                    Photography: Unsplash
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-hairline py-5 sm:flex-row sm:items-baseline">
          <p className="text-[0.875rem] leading-[1.5] text-muted">
            © {site.name}
          </p>
          <a
            href="#top"
            className="group inline-flex min-h-11 items-center gap-2 py-2 text-[0.875rem] leading-[1.5] text-forest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <span aria-hidden="true" className="inline-block translate-y-[-1px]">↑</span>
            <span className="underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] transition-colors group-hover:decoration-current group-focus-visible:decoration-current">Back to top</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
