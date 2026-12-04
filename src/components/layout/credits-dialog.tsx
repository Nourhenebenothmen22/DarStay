"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { photoCredits, site } from "@/content/site";

export function CreditsDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const [open, setOpen] = useState(false);
  const dialogId = "credits-dialog";

  function openDialog() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setOpen(true);
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      if (wasOpenRef.current) {
        triggerRef.current?.focus();
      }
      wasOpenRef.current = false;
      setOpen(false);
    };

    const onCancel = () => {
      wasOpenRef.current = true;
    };

    dialog.addEventListener("close", onClose);
    dialog.addEventListener("cancel", onCancel);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("cancel", onCancel);
    };
  }, []);

  const handleOpen = () => {
    wasOpenRef.current = true;
    openDialog();
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      closeDialog();
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleOpen}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        className="group inline-flex min-h-11 items-center gap-1.5 py-2 text-[1rem] leading-[1.5] text-ink transition-colors hover:text-forest focus-visible:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      >
        <span className="underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] transition-colors group-hover:decoration-current group-focus-visible:decoration-current">Credits</span>
        <span aria-hidden="true" className="text-[0.85em] text-muted">+</span>
      </button>

      <dialog
        id={dialogId}
        ref={dialogRef}
        onClick={handleBackdropClick}
        aria-labelledby="credits-title"
        className="m-auto w-[min(42rem,calc(100vw-2rem))] max-w-none border border-hairline bg-canvas p-0 text-ink backdrop:bg-forest-deep/50"
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline px-5 py-4 sm:px-6">
          <div>
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-accent-ink">
              Photography
            </p>
            <h2
              id="credits-title"
              className="mt-2 font-display text-[1.75rem] leading-tight text-forest"
            >
              Credits
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close credits"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border-strong text-forest transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <X aria-hidden="true" size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="max-h-[min(70vh,32rem)] overflow-y-auto px-5 py-5 sm:px-6">
          <ul className="grid list-none gap-x-8 gap-y-4 p-0 [grid-template-columns:repeat(auto-fit,minmax(16rem,1fr))]">
            {photoCredits.map((credit) => (
              <li key={`${credit.author}-${credit.work}`} className="min-w-0">
                <p className="text-[1rem] leading-[1.5] text-ink">
                  {credit.author}
                </p>
                <p className="mt-1 text-[0.9375rem] leading-[1.5] text-muted">
                  {credit.work}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-hairline pt-4 text-[0.9375rem] leading-[1.6] text-muted">
            Source:{" "}
            <a
              href={site.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-forest underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] decoration-1 underline-offset-[3px] transition-colors hover:decoration-current focus-visible:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              Unsplash License
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </dialog>
    </>
  );
}
