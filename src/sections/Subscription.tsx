import { Check, Info } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { images } from "@/constants/media";
import { useI18n } from "@/i18n/useI18n";
import { getWhatsAppUrl } from "@/utils/whatsapp";

export function Subscription() {
  const { dictionary } = useI18n();
  const { subscription } = dictionary;

  return (
    <Section id="suscripcion" labelledBy="suscripcion-title">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-accent-deep p-5 text-bone shadow-lift md:rounded-[2.25rem] md:p-9 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_8%,rgb(250_246_241/0.14),transparent_36%),radial-gradient(circle_at_8%_96%,rgb(34_29_26/0.16),transparent_42%)]"
        />

        <div className="relative grid gap-9 md:grid-cols-[1.02fr_0.98fr] md:items-center md:gap-9 lg:gap-14">
          <div>
            <Reveal>
              <SectionHeading
                id="suscripcion-title"
                numberLabel={subscription.index}
                eyebrow={subscription.eyebrow}
                title={subscription.title}
                lead={subscription.lead}
                inverted
              />
            </Reveal>

            <div className="mt-8 space-y-4">
              {subscription.points.map((point, index) => (
                <Reveal key={point.title} delay={index * 0.06}>
                  <div className="flex items-start gap-3.5 border-t border-bone/18 pt-4">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-bone/30 bg-bone/10">
                      <Check aria-hidden="true" className="size-3.5" strokeWidth={2} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold tracking-[-0.02em] text-bone">
                        {point.title}
                      </p>
                      <p className="pretty mt-1 text-sm leading-relaxed text-bone/82">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={getWhatsAppUrl(dictionary.common.whatsappMessage(subscription.ctaSubject))}
                target="_blank"
                rel="noreferrer noopener"
                variant="secondary"
                className="w-full border-bone bg-bone text-ink hover:bg-bone-deep sm:w-auto"
              >
                {subscription.cta}
              </ButtonLink>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-bone/82">
              <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.8} />
              <span>{subscription.note}</span>
            </p>
          </div>

          <Reveal delay={0.08} className="h-full">
            <figure className="relative h-full overflow-hidden rounded-[1.35rem] border border-bone/20">
              <div className="aspect-[4/5] md:aspect-auto md:h-full md:min-h-[32rem]">
                <Photo
                  image={images.suscripcion}
                  alt={subscription.imageAlt}
                  sizes="(min-width: 768px) 42vw, 88vw"
                  className="h-full"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent"
              />
              <div className="absolute top-4 left-4">
                <Tag className="border-white/40 bg-bone/85">{subscription.caption}</Tag>
              </div>
              <figcaption className="absolute right-4 bottom-4 left-4 rounded-xl border border-white/25 bg-ink/58 p-4 text-sm text-bone backdrop-blur-md">
                <span className="eyebrow text-bone/80">{subscription.captionEyebrow}</span>
                <p className="mt-1.5 font-medium tracking-[-0.02em]">{subscription.title}</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
