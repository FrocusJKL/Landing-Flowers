import { useId, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/utils/cn";

export type AccordionItem = {
  id: string;
  question: string;
  answer: string;
};

type AccordionProps = {
  items: readonly AccordionItem[];
  className?: string;
};

export function Accordion({ items, className }: AccordionProps) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function moveFocus(currentIndex: number, direction: 1 | -1) {
    const nextIndex = (currentIndex + direction + items.length) % items.length;
    triggerRefs.current[nextIndex]?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveFocus(index, 1);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(index, -1);
    }

    if (event.key === "Home") {
      event.preventDefault();
      triggerRefs.current[0]?.focus();
    }

    if (event.key === "End") {
      event.preventDefault();
      triggerRefs.current[items.length - 1]?.focus();
    }
  }

  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                ref={(node) => {
                  triggerRefs.current[index] = node;
                }}
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => {
                  setOpenId(isOpen ? null : item.id);
                }}
                onKeyDown={(event) => {
                  handleKeyDown(event, index);
                }}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-300 ease-soft hover:text-accent focus-visible:text-accent md:py-7"
              >
                <span className="pretty text-base font-medium tracking-[-0.015em] text-ink md:text-lg">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-line-strong text-ink-soft transition-[transform,background-color,border-color] duration-300 ease-soft group-hover:border-accent/40 group-hover:text-accent",
                    isOpen && "rotate-45 border-accent/40 bg-accent/8 text-accent",
                  )}
                >
                  <Plus className="size-4" strokeWidth={1.7} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-soft",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="pretty max-w-2xl pb-7 text-sm leading-relaxed text-ink-muted md:text-base">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
