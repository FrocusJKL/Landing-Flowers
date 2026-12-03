import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant;
  withArrow?: boolean;
  children: ReactNode;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "border border-accent bg-accent text-bone shadow-[0_14px_34px_-18px_rgb(180_85_60/0.8)] hover:border-accent-deep hover:bg-accent-deep",
  secondary:
    "border border-line-strong bg-bone/72 text-ink backdrop-blur-sm hover:border-ink/25 hover:bg-bone-deep/80",
  ghost: "border border-transparent text-ink hover:bg-ink/5",
};

export function ButtonLink({
  variant = "primary",
  withArrow = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-5 py-3 text-sm font-semibold tracking-[-0.01em] whitespace-nowrap transition-[background-color,border-color,color,transform] duration-300 ease-soft active:translate-y-px",
        variants[variant],
        className,
      )}
      {...props}
    >
      <span className="inline-flex items-center gap-2.5">{children}</span>
      {withArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 ease-soft group-hover:translate-x-1"
          strokeWidth={1.8}
        />
      ) : null}
    </a>
  );
}
