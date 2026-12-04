import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionTone = "canvas" | "subtle" | "inverse";

export function Section({
  id,
  labelledBy,
  tone = "canvas",
  className,
  children,
}: {
  id?: string;
  labelledBy?: string;
  tone?: SectionTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "py-16 lg:py-24",
        tone === "subtle" && "bg-surface-subtle",
        tone === "inverse" && "on-inverse bg-surface-inverse text-ivory",
        className,
      )}
    >
      {children}
    </section>
  );
}
