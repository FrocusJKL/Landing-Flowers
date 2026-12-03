import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type SectionProps = {
  id: string;
  labelledBy: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
};

export function Section({ id, labelledBy, children, className, innerClassName }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative section-space", className)}
    >
      <div className={cn("container-page", innerClassName)}>{children}</div>
    </section>
  );
}
