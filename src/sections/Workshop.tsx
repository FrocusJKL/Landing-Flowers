import { ArrowUpRight, Building2, Gem, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { images } from "@/constants/media";
import { useI18n } from "@/i18n/useI18n";
import { getWhatsAppUrl } from "@/utils/whatsapp";

const workshopIcons: Record<string, LucideIcon> = {
  bodas: Gem,
  empresas: Building2,
};

export function Workshop() {
  const { dictionary } = useI18n();
  const { workshop } = dictionary;

  return (
    <Section id="taller" labelledBy="taller-title" className="border-y border-line bg-bone-soft">
      <div className="grid gap-9 md:grid-cols-[0.92fr_1.08fr] md:items-center md:gap-10 lg:gap-14">
        <Reveal className="order-2 md:order-1">
          <figure className="relative overflow-hidden rounded-[1.5rem] border border-white/70 shadow-lift md:rounded-[1.75rem]">
            <div className="aspect-[6/5]">
              <Photo
                image={images.taller}
                alt={workshop.imageAlt}
                sizes="(min-width: 768px) 42vw, 92vw"
              />
            </div>
            <div className="absolute top-4 left-4">
              <Tag className="border-white/55 bg-bone/85">{workshop.tag}</Tag>
            </div>
          </figure>
        </Reveal>

        <div className="order-1 md:order-2">
          <Reveal>
            <SectionHeading
              id="taller-title"
              numberLabel={workshop.index}
              eyebrow={workshop.eyebrow}
              title={workshop.title}
              lead={workshop.lead}
            />
          </Reveal>

          <div className="mt-8 grid gap-3 md:grid-cols-1 lg:grid-cols-2">
            {workshop.cards.map((card, index) => {
              const Icon = workshopIcons[card.id] ?? Gem;

              return (
                <Reveal key={card.id} delay={index * 0.06}>
                  <article className="group flex h-full flex-col rounded-[1.2rem] border border-line bg-bone/72 p-5">
                    <span className="grid size-9 place-items-center rounded-full border border-line bg-bone text-accent">
                      <Icon aria-hidden="true" className="size-4" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold tracking-[-0.03em] text-ink">
                      {card.title}
                    </h3>
                    <p className="pretty mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                      {card.description}
                    </p>
                    <a
                      href={getWhatsAppUrl(dictionary.common.whatsappMessage(card.cta))}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-5 inline-flex min-h-9 w-fit items-center gap-1.5 text-xs font-semibold text-accent transition-colors duration-300 hover:text-accent-deep"
                    >
                      {card.cta}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.8}
                      />
                    </a>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.12}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink
                href={getWhatsAppUrl(dictionary.common.whatsappMessage(workshop.ctaSubject))}
                target="_blank"
                rel="noreferrer noopener"
                className="w-full sm:w-auto"
              >
                {workshop.cta}
              </ButtonLink>
              <p className="pretty max-w-sm text-xs leading-relaxed text-ink-muted">
                {workshop.note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
