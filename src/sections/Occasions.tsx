import { ArrowUpRight, CakeSlice, Gem, Heart, Leaf, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/useI18n";
import { getWhatsAppUrl } from "@/utils/whatsapp";

const occasionIcons: Record<string, LucideIcon> = {
  cumpleanos: CakeSlice,
  aniversario: Heart,
  condolencias: Leaf,
  bodas: Gem,
};

export function Occasions() {
  const { dictionary } = useI18n();
  const { occasions } = dictionary;

  return (
    <Section
      id="ocasiones"
      labelledBy="ocasiones-title"
      className="border-y border-line bg-bone-soft"
    >
      <SectionHeading
        id="ocasiones-title"
        numberLabel={occasions.index}
        eyebrow={occasions.eyebrow}
        title={occasions.title}
        lead={occasions.lead}
      />

      <div className="mt-10 grid gap-3 md:mt-14 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
        {occasions.items.map((occasion, index) => {
          const Icon = occasionIcons[occasion.id] ?? Leaf;

          return (
            <Reveal key={occasion.id} delay={index * 0.05}>
              <article className="group flex h-full flex-col rounded-[1.25rem] border border-white/75 bg-bone/62 p-5 shadow-[0_18px_45px_-35px_rgb(70_42_28/0.35)] backdrop-blur-sm transition-[border-color,background-color,transform,box-shadow] duration-300 ease-soft hover:-translate-y-1 hover:border-white hover:bg-bone/88 hover:shadow-soft md:p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-10 place-items-center rounded-full border border-line bg-bone text-accent">
                    <Icon aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[0.6rem] tracking-[0.14em] text-ink-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-semibold tracking-[-0.035em] text-ink md:text-xl">
                  {occasion.title}
                </h3>
                <p className="pretty mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {occasion.description}
                </p>

                <a
                  href={getWhatsAppUrl(dictionary.common.whatsappMessage(occasion.subject))}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-6 inline-flex min-h-9 w-fit items-center gap-1.5 rounded-full text-xs font-semibold text-accent transition-colors duration-300 ease-soft hover:text-accent-deep"
                >
                  {occasion.action}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-300 ease-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.8}
                  />
                </a>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
