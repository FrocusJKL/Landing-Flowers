import { site } from "@/constants/site";
import { cn } from "@/utils/cn";

type LogoProps = {
  className?: string;
  inverted?: boolean;
  compact?: boolean;
};

export function Logo({ className, inverted = false, compact = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "relative grid size-10 place-items-center rounded-full border",
          inverted ? "border-bone/18 bg-bone/8" : "border-line bg-bone/75",
        )}
      >
        <svg viewBox="0 0 40 40" className="size-7" fill="none">
          <g fill="var(--color-accent)">
            <ellipse cx="20" cy="10.5" rx="4.1" ry="7" />
            <ellipse cx="20" cy="10.5" rx="4.1" ry="7" transform="rotate(72 20 20)" />
            <ellipse cx="20" cy="10.5" rx="4.1" ry="7" transform="rotate(144 20 20)" />
            <ellipse cx="20" cy="10.5" rx="4.1" ry="7" transform="rotate(216 20 20)" />
            <ellipse cx="20" cy="10.5" rx="4.1" ry="7" transform="rotate(288 20 20)" />
          </g>
          <circle
            cx="20"
            cy="20"
            r="3.3"
            fill={inverted ? "var(--color-bone)" : "var(--color-ink)"}
          />
          <circle cx="20" cy="20" r="1.25" fill="var(--color-sage)" />
        </svg>
      </span>
      {!compact ? (
        <span className="flex flex-col">
          <span
            className={cn(
              "text-[0.9rem] leading-tight font-semibold tracking-[-0.03em]",
              inverted ? "text-bone" : "text-ink",
            )}
          >
            {site.shortName}
          </span>
          <span
            className={cn(
              "mt-1 font-mono text-[0.55rem] tracking-[0.15em] uppercase",
              inverted ? "text-bone/55" : "text-ink-muted",
            )}
          >
            {site.city}
          </span>
        </span>
      ) : null}
    </span>
  );
}
