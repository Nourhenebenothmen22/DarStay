"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";

export function MobileNav({ activeHref }: { activeHref: string | null }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");

    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) {
        dialogRef.current?.close();
      }
    }

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-border-strong px-3 text-label font-semibold text-forest transition-colors hover:border-forest hover:bg-surface-subtle motion-safe:duration-150 lg:hidden"
      >
        <Menu aria-hidden="true" size={18} strokeWidth={1.75} />
        Menu
      </button>

      <dialog
        id="mobile-navigation"
        ref={dialogRef}
        onClose={() => setOpen(false)}
        aria-label="Site menu"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-canvas p-0 text-ink backdrop:bg-forest-deep/70 lg:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-5 py-4">
            <span className="font-display text-2xl leading-none text-forest">
              {site.name}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm px-3 text-label font-semibold text-forest hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              Close
              <X aria-hidden="true" size={18} strokeWidth={1.75} />
            </button>
          </div>

          <nav aria-label="Primary" className="flex-1 overflow-y-auto px-5 py-8">
            <ul className="space-y-1">
              {site.nav.map((link, index) => {
                const active = activeHref === link.href;

                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={active ? "location" : undefined}
                      className={cn(
                        "flex min-h-14 items-baseline gap-4 border-b border-hairline py-4 font-display text-heading-l text-forest",
                        active && "underline decoration-2 underline-offset-4",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="font-sans text-eyebrow font-semibold text-muted"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <ButtonLink
              href={site.hostCta.href}
              onClick={closeMenu}
              className="mt-10 w-full"
            >
              {site.hostCta.label}
            </ButtonLink>
          </nav>

          <div className="border-t border-hairline px-5 py-5 text-body-s text-muted">
            {site.tagline}
          </div>
        </div>
      </dialog>
    </>
  );
}
