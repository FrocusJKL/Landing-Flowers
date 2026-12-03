import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MapPreview } from "@/components/ui/MapPreview";
import { OrderButton } from "@/components/ui/OrderButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { useI18n } from "@/i18n/useI18n";
import { getWhatsAppUrl } from "@/utils/whatsapp";

export function Contact() {
  const { dictionary } = useI18n();
  const { contact } = dictionary;

  const pendingChannels = [
    { ...contact.channels.phone, icon: Phone },
    { ...contact.channels.address, icon: MapPin },
    { ...contact.channels.hours, icon: Clock3 },
  ];

  return (
    <Section id="contacto" labelledBy="contacto-title" className="border-t border-line">
      <Reveal>
        <SectionHeading
          id="contacto-title"
          numberLabel={contact.index}
          eyebrow={contact.eyebrow}
          title={contact.title}
          lead={contact.lead}
        />
      </Reveal>

      <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-[0.96fr_1.04fr] md:gap-5 lg:gap-7">
        <div className="flex flex-col gap-3">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.35rem] border border-ink bg-ink p-5 text-bone shadow-lift md:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_92%_6%,rgb(180_85_60/0.3),transparent_48%)]"
              />
              <div className="relative">
                <span className="grid size-10 place-items-center rounded-full border border-bone/18 bg-bone/8">
                  <MessageCircle aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.6} />
                </span>
                <p className="mt-6 font-mono text-[0.62rem] tracking-[0.13em] text-bone/80 uppercase">
                  {contact.channels.whatsapp.label}
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.045em] text-bone">
                  {contact.channels.whatsapp.value}
                </p>
                <p className="pretty mt-2 max-w-sm text-sm leading-relaxed text-bone/80">
                  {contact.channels.whatsapp.note}
                </p>
                <OrderButton
                  subject={contact.channels.whatsapp.subject}
                  label={contact.channels.whatsapp.action}
                  className="mt-6 w-full sm:w-auto"
                />
              </div>
            </div>
          </Reveal>

          <div className="grid flex-1 gap-3 sm:grid-cols-2">
            {pendingChannels.map((channel, index) => {
              const Icon = channel.icon;

              return (
                <Reveal key={channel.label} delay={0.05 + index * 0.04}>
                  <div className="flex h-full flex-col rounded-[1.1rem] border border-line bg-bone-soft/72 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid size-8 place-items-center rounded-full border border-line bg-bone text-accent">
                        <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.7} />
                      </span>
                      <Tag tone="sage">{dictionary.common.pending}</Tag>
                    </div>
                    <p className="mt-4 font-mono text-[0.58rem] tracking-[0.12em] text-ink-muted uppercase">
                      {channel.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold tracking-[-0.02em] text-ink">
                      {channel.value}
                    </p>
                    <p className="pretty mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {channel.note}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col rounded-[1.35rem] border border-line bg-bone-soft/72 p-3 md:p-4">
            <MapPreview
              title={contact.mapTitle}
              markerLabel={contact.mapMarker}
              className="min-h-[18rem] flex-1 md:min-h-[24rem]"
            />
            <div className="flex flex-col gap-4 px-1 pt-4 pb-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="pretty max-w-xs text-xs leading-relaxed text-ink-muted">
                {contact.mapNote}
              </p>
              <ButtonLink
                href={getWhatsAppUrl(
                  dictionary.common.whatsappMessage("indicaciones para llegar al taller"),
                )}
                target="_blank"
                rel="noreferrer noopener"
                variant="secondary"
                className="shrink-0"
              >
                <MapPin aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
                {contact.directions}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
