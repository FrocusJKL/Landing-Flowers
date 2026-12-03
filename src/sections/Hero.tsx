import { ArrowDown, Clock3 } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { OrderButton } from "@/components/ui/OrderButton";
import { Photo } from "@/components/ui/Photo";
import { Tag } from "@/components/ui/Tag";
import { images } from "@/constants/media";
import { useI18n } from "@/i18n/useI18n";

export function Hero() {
  const { dictionary } = useI18n();
  const { hero } = dictionary;

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24"
    >
      <div className="container-page">
        <div className="grid items-center gap-12 md:grid-cols-[1.04fr_0.96fr] md:gap-10 lg:gap-16">
          <div className="relative">
            <p className="eyebrow flex items-center gap-3 text-ink-muted">
              <span className="text-accent">{hero.index}</span>
              <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
              <span>{hero.eyebrow}</span>
            </p>

            <h1
              id="hero-title"
              className="display mt-6 max-w-[13ch] text-[clamp(2.45rem,7.4vw,6rem)]"
            >
              <span className="block">{hero.titleStart}</span>
              <span className="mt-1 block text-accent">{hero.titleAccent}</span>
            </h1>

            <p className="pretty mt-6 max-w-[34rem] text-base leading-relaxed text-ink-muted md:text-lg">
              {hero.lead}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <OrderButton subject="un ramo" className="w-full sm:w-auto" />
              <ButtonLink href="#ramos" variant="secondary" withArrow className="w-full sm:w-auto">
                {dictionary.common.secondaryCta}
              </ButtonLink>
            </div>

            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
              <Clock3
                aria-hidden="true"
                className="mt-0.5 size-3.5 shrink-0 text-accent"
                strokeWidth={1.8}
              />
              <span>{hero.note}</span>
            </p>

            <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-3 sm:gap-4">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse gap-1.5">
                  <dt className="max-w-[18ch] text-[0.7rem] leading-snug text-ink-muted">
                    {stat.label}
                  </dt>
                  <dd className="font-mono text-lg tracking-[-0.05em] text-ink">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-[35rem] md:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_60%_20%,rgb(180_85_60/0.14),transparent_65%)] blur-2xl"
            />
            <figure className="relative overflow-hidden rounded-[1.75rem] border border-white/65 shadow-lift md:rounded-[2rem]">
              <div className="relative aspect-[5/6]">
                <Photo
                  image={images.hero}
                  alt={hero.imageAlt}
                  priority
                  sizes="(min-width: 768px) 44vw, 92vw"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/42 via-transparent to-transparent"
                />
              </div>

              <div className="absolute top-4 left-4">
                <Tag className="border-white/55 bg-bone/82">{hero.cardTag}</Tag>
              </div>

              <figcaption className="absolute right-3 bottom-3 left-3 rounded-[1.25rem] border border-white/55 bg-bone/82 p-4 shadow-soft backdrop-blur-xl md:right-4 md:bottom-4 md:left-4 md:p-5">
                <p className="eyebrow text-accent">{hero.cardKicker}</p>
                <p className="mt-2 text-base font-semibold tracking-[-0.03em] text-ink md:text-lg">
                  {hero.cardTitle}
                </p>
                <p className="pretty mt-1.5 text-xs leading-relaxed text-ink-muted md:text-sm">
                  {hero.cardText}
                </p>
              </figcaption>
            </figure>

            <a
              href="#ocasiones"
              aria-label={hero.scrollLabel}
              className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full px-3 py-2 font-mono text-[0.6rem] tracking-[0.14em] text-ink-muted uppercase transition-colors duration-300 hover:text-accent md:hidden"
            >
              <span>{hero.scrollLabel}</span>
              <ArrowDown aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
