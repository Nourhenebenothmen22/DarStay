"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { cn } from "@/lib/cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      setScrolled(window.scrollY > 8);

      const threshold = (headerRef.current?.offsetHeight ?? 0) + 24;
      let next: string | null = null;

      for (const link of site.nav) {
        const hash = link.href.includes("#") ? `#${link.href.split("#")[1]}` : link.href;
        const target = document.querySelector<HTMLElement>(hash);

        if (!target) {
          continue;
        }

        const rect = target.getBoundingClientRect();

        if (rect.top <= threshold && rect.bottom > threshold) {
          next = link.href;
        }
      }

      setActiveHref(next);
    }

    function requestUpdate() {
      if (frame === 0) {
        frame = requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] motion-safe:duration-200",
        scrolled
          ? "border-hairline bg-canvas/95 backdrop-blur-md"
          : "border-transparent bg-canvas",
      )}
    >
      <Container className="flex min-h-18 flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3 lg:min-h-22 lg:flex-nowrap lg:py-0">
        <a
          href="#top"
          className="font-display text-2xl leading-none tracking-tight text-forest lg:text-[1.75rem]"
        >
          {site.name}
          <span className="sr-only"> — home</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {site.nav.map((link) => {
              const active = activeHref === link.href;

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center border-b pb-1 text-label font-medium transition-colors motion-safe:duration-150",
                      active
                        ? "border-forest text-forest"
                        : "border-transparent text-ink hover:border-forest hover:text-forest",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.hostCta.href}
            className="hidden min-h-11 items-center rounded-sm border border-forest px-4 text-label font-semibold text-forest transition-colors hover:bg-surface-subtle motion-safe:duration-150 lg:inline-flex"
          >
            {site.hostCta.label}
          </a>
          <MobileNav activeHref={activeHref} />
        </div>
      </Container>

      <noscript>
        <nav aria-label="Primary" className="border-t border-hairline lg:hidden">
          <Container className="flex flex-wrap gap-x-6 gap-y-2 py-4">
            {site.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-label font-semibold text-forest underline-offset-4 hover:underline"
              >
                {link.label}
              </a>
            ))}
            <a
              href={site.hostCta.href}
              className="text-label font-semibold text-forest underline-offset-4 hover:underline"
            >
              {site.hostCta.label}
            </a>
          </Container>
        </nav>
      </noscript>
    </header>
  );
}
