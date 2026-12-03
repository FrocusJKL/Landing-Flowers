import { CalendarClock, Clock3, MapPin, Truck, type LucideIcon } from "lucide-react";
import { OrderButton } from "@/components/ui/OrderButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/useI18n";
import { cn } from "@/utils/cn";

const deliveryIcons: Record<string, LucideIcon> = {
  cutoff: Clock3,
  zone: MapPin,
  hours: CalendarClock,
  today: Truck,
};

export function Delivery() {
  const { dictionary } = useI18n();
  const { delivery } = dictionary;

  return (
    <Section id="entregas" labelledBy="entregas-title">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <SectionHeading
            id="entregas-title"
            numberLabel={delivery.index}
            eyebrow={delivery.eyebrow}
            title={delivery.title}
            lead={delivery.lead}
          />
        </Reveal>
        <Reveal delay={0.08} className="shrink-0">
          <OrderButton
            subject={delivery.ctaSubject}
            label={delivery.cta}
            variant="secondary"
            className="w-full md:w-auto"
          />
        </Reveal>
      </div>

      <dl className="mt-10 grid gap-3 md:mt-14 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
        {delivery.facts.map((fact, index) => {
          const Icon = deliveryIcons[fact.id] ?? Clock3;
          const isAccent = fact.id === "cutoff";

          return (
            <Reveal
              key={fact.id}
              delay={index * 0.04}
              className={cn(
                "flex h-full flex-col rounded-[1.25rem] border p-5 transition-transform duration-300 ease-soft hover:-translate-y-0.5 md:p-6",
                isAccent
                  ? "border-accent bg-accent text-bone shadow-[0_24px_55px_-35px_rgb(180_85_60/0.65)]"
                  : "border-line bg-bone-soft/72 text-ink",
              )}
            >
              <dt className="flex flex-col items-start">
                <span
                  className={cn(
                    "grid size-9 place-items-center rounded-full border",
                    isAccent
                      ? "border-bone/25 bg-bone/10 text-bone"
                      : "border-line bg-bone text-accent",
                  )}
                >
                  <Icon aria-hidden="true" className="size-4" strokeWidth={1.7} />
                </span>
                <span
                  className={cn(
                    "mt-6 font-mono text-[0.6rem] tracking-[0.12em] uppercase",
                    isAccent ? "text-bone/85" : "text-ink-muted",
                  )}
                >
                  {fact.label}
                </span>
              </dt>
              <dd
                className={cn(
                  "mt-2 text-2xl font-semibold tracking-[-0.045em]",
                  isAccent ? "text-bone" : "text-ink",
                )}
              >
                {fact.value}
              </dd>
              <dd
                className={cn(
                  "pretty mt-3 flex-1 text-xs leading-relaxed",
                  isAccent ? "text-bone/85" : "text-ink-muted",
                )}
              >
                {fact.description}
              </dd>
            </Reveal>
          );
        })}
      </dl>

      <p className="pretty mt-6 max-w-2xl text-xs leading-relaxed text-ink-muted">
        {delivery.note}
      </p>
    </Section>
  );
}
