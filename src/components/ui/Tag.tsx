import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type TagProps = {
  children: ReactNode;
  tone?: "neutral" | "sage";
  className?: string;
};

export function Tag({ children, tone = "neutral", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.625rem] font-medium tracking-[0.12em] uppercase",
        tone === "neutral"
          ? "border-line bg-bone/70 text-ink-soft"
          : "border-sage/35 bg-sage-soft text-ink",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", tone === "neutral" ? "bg-accent" : "bg-sage")}
      />
      {children}
    </span>
  );
}
