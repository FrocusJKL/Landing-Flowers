import { Accordion } from "@/components/ui/Accordion";
import { OrderButton } from "@/components/ui/OrderButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/useI18n";

export function Faq() {
  const { dictionary } = useI18n();
  const { faq } = dictionary;

  return (
    <Section
      id="preguntas"
      labelledBy="preguntas-title"
      className="border-t border-line bg-bone-soft"
    >
      <div className="grid gap-10 md:grid-cols-[0.82fr_1.18fr] md:gap-12 lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHeading
              id="preguntas-title"
              numberLabel={faq.index}
              eyebrow={faq.eyebrow}
              title={faq.title}
              lead={faq.lead}
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 rounded-[1.25rem] border border-line bg-bone/72 p-5 md:mt-10">
              <p className="text-sm font-semibold tracking-[-0.02em] text-ink">{faq.helpTitle}</p>
              <p className="pretty mt-2 text-sm leading-relaxed text-ink-muted">{faq.helpText}</p>
              <OrderButton
                subject={faq.helpSubject}
                label={faq.helpCta}
                variant="secondary"
                className="mt-4 w-full"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Accordion items={faq.items} />
        </Reveal>
      </div>
    </Section>
  );
}
