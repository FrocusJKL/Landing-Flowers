import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FilterGroup } from "@/components/ui/FilterGroup";
import { OrderButton } from "@/components/ui/OrderButton";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { images } from "@/constants/media";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useI18n } from "@/i18n/useI18n";

type BouquetFilter = "all" | "fresh" | "dry";
type ImageKey = keyof typeof images;

const imageByKey: Record<ImageKey, (typeof images)[ImageKey]> = images;

export function Bouquets() {
  const { dictionary } = useI18n();
  const { bouquets } = dictionary;
  const prefersReducedMotion = usePrefersReducedMotion();
  const [filter, setFilter] = useState<BouquetFilter>("all");

  const filteredItems = bouquets.items.filter((item) => {
    return filter === "all" || item.filter === filter;
  });

  const filters = [
    { value: "all" as const, label: bouquets.filters.all, count: bouquets.items.length },
    {
      value: "fresh" as const,
      label: bouquets.filters.fresh,
      count: bouquets.items.filter((item) => item.filter === "fresh").length,
    },
    {
      value: "dry" as const,
      label: bouquets.filters.dry,
      count: bouquets.items.filter((item) => item.filter === "dry").length,
    },
  ];

  return (
    <Section id="ramos" labelledBy="ramos-title">
      <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <SectionHeading
            id="ramos-title"
            numberLabel={bouquets.index}
            eyebrow={bouquets.eyebrow}
            title={bouquets.title}
            lead={bouquets.lead}
          />
        </Reveal>
        <Reveal delay={0.08} className="shrink-0">
          <FilterGroup
            label={bouquets.filterLabel}
            value={filter}
            options={filters}
            onChange={setFilter}
          />
        </Reveal>
      </div>

      <p className="sr-only" aria-live="polite">
        {bouquets.results(filteredItems.length)}
      </p>

      <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredItems.map((item) => (
            <motion.article
              key={item.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-line bg-bone/72 shadow-[0_26px_60px_-48px_rgb(70_42_28/0.5)] transition-[border-color,box-shadow] duration-300 ease-soft hover:border-line-strong hover:shadow-soft"
            >
              <div className="relative aspect-[5/6] overflow-hidden bg-bone-deep">
                <Photo
                  image={imageByKey[item.image as ImageKey]}
                  alt={item.alt}
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 44vw, 92vw"
                  imageClassName="transition-transform duration-300 ease-soft group-hover:scale-[1.025]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-70"
                />
                <div className="absolute top-3.5 left-3.5">
                  <Tag className="border-white/55 bg-bone/85">{item.tag}</Tag>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 md:p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-[-0.04em] text-ink">{item.name}</h3>
                  <span className="mt-1 font-mono text-[0.6rem] tracking-[0.12em] text-ink-muted">
                    {item.id.slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <p className="pretty mt-2 text-sm leading-relaxed text-ink-muted">{item.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-line pt-4">
                  {item.includes.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1 shrink-0 rounded-full bg-accent"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <OrderButton
                    subject={item.name}
                    context={item.name}
                    variant="secondary"
                    className="w-full"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      <p className="pretty mt-7 max-w-3xl text-xs leading-relaxed text-ink-muted">
        {bouquets.note}
      </p>
    </Section>
  );
}
