import { cn } from "@/utils/cn";

type SectionHeadingProps = {
  id: string;
  numberLabel: string;
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
  inverted?: boolean;
};

export function SectionHeading({
  id,
  numberLabel,
  eyebrow,
  title,
  lead,
  align = "left",
  className,
  inverted = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <p
        className={cn(
          "eyebrow flex items-center gap-3",
          inverted ? "text-bone/82" : "text-ink-muted",
        )}
      >
        <span className={inverted ? "text-bone" : "text-accent-deep"}>{numberLabel}</span>
        <span
          aria-hidden="true"
          className={cn("h-px w-7", inverted ? "bg-bone/25" : "bg-line-strong")}
        />
        <span>{eyebrow}</span>
      </p>
      <h2
        id={id}
        className={cn(
          "display mt-5 max-w-[18ch] text-[clamp(2.2rem,5.2vw,4.4rem)]",
          inverted ? "text-bone" : "text-ink",
          align === "center" && "max-w-[20ch]",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "pretty mt-5 max-w-[48rem] text-base leading-relaxed md:text-lg",
            inverted ? "text-bone/82" : "text-ink-muted",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
