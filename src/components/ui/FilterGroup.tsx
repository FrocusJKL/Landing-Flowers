import { useRef } from "react";
import { cn } from "@/utils/cn";

type FilterOption<T extends string> = {
  value: T;
  label: string;
  count?: number;
};

type FilterGroupProps<T extends string> = {
  label: string;
  value: T;
  options: readonly FilterOption<T>[];
  onChange: (value: T) => void;
  className?: string;
};

export function FilterGroup<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: FilterGroupProps<T>) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function selectByIndex(index: number) {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    buttonRefs.current[index]?.focus();
  }

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex flex-wrap items-center gap-1 rounded-full border border-line bg-bone/65 p-1 backdrop-blur-sm",
        className,
      )}
    >
      {options.map((option, index) => {
        const isSelected = option.value === value;

        return (
          <button
            key={option.value}
            ref={(node) => {
              buttonRefs.current[index] = node;
            }}
            type="button"
            aria-pressed={isSelected}
            onClick={() => {
              onChange(option.value);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                event.preventDefault();
                selectByIndex((index + 1) % options.length);
              }

              if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                event.preventDefault();
                selectByIndex((index - 1 + options.length) % options.length);
              }

              if (event.key === "Home") {
                event.preventDefault();
                selectByIndex(0);
              }

              if (event.key === "End") {
                event.preventDefault();
                selectByIndex(options.length - 1);
              }
            }}
            className={cn(
              "inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-[background-color,color,box-shadow] duration-300 ease-soft",
              isSelected
                ? "bg-ink text-bone shadow-[0_6px_18px_-10px_rgb(34_29_26/0.55)]"
                : "text-ink-muted hover:bg-bone-deep/75 hover:text-ink",
            )}
          >
            {option.label}
            {typeof option.count === "number" ? (
              <span
                className={cn(
                  "font-mono text-[0.625rem] tracking-wider",
                  isSelected ? "text-bone/60" : "text-ink-muted/70",
                )}
              >
                {option.count.toString().padStart(2, "0")}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
