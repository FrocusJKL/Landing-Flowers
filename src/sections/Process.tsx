import { OrderButton } from "@/components/ui/OrderButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/useI18n";

export function Process() {
  const { dictionary } = useI18n();
  const { process } = dictionary;

  return (
    <Section
      id="como-funciona"
      labelledBy="proceso-title"
      className="border-y border-ink bg-ink text-bone"
      innerClassName="relative"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-80 bg-[radial-gradient(ellipse_at_20%_0%,rgb(180_85_60/0.28),transparent_62%)]"
      />
      <div className="relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              id="proceso-title"
              numberLabel={process.index}
              eyebrow={process.eyebrow}
              title={process.title}
              lead={process.lead}
              inverted
            />
          </Reveal>
          <Reveal delay={0.08} className="shrink-0">
            <OrderButton
              subject={process.ctaSubject}
              label={process.cta}
              className="w-full md:w-auto"
            />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-6">
          {process.steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08}>
              <article className="flex h-full flex-col border-t border-bone/18 pt-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-3xl tracking-[-0.08em] text-accent-light">
                    {step.number}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-bone/12" />
                </div>
                <h3 className="mt-10 text-xl font-semibold tracking-[-0.035em] text-bone md:text-2xl">
                  {step.title}
                </h3>
                <p className="pretty mt-3 text-sm leading-relaxed text-bone/68">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
