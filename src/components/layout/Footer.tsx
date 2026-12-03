import { ArrowUp, ExternalLink, MessageCircle } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { site, missingBusinessData } from "@/constants/site";
import { useI18n } from "@/i18n/useI18n";
import { getWhatsAppUrl } from "@/utils/whatsapp";

const footerNav = [
  { href: "#ocasiones", key: "occasions" },
  { href: "#ramos", key: "bouquets" },
  { href: "#como-funciona", key: "process" },
  { href: "#suscripcion", key: "subscription" },
  { href: "#taller", key: "workshop" },
  { href: "#entregas", key: "delivery" },
  { href: "#preguntas", key: "faq" },
  { href: "#contacto", key: "contact" },
] as const;

export function Footer() {
  const { dictionary } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-bone">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_25%_0%,rgb(180_85_60/0.2),transparent_58%)]"
      />
      <div className="relative container-page py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:gap-10">
          <div>
            <a
              href="#inicio"
              className="inline-flex rounded-full transition-opacity duration-300 hover:opacity-75"
            >
              <Logo inverted />
            </a>
            <p className="pretty mt-6 max-w-sm text-sm leading-relaxed text-bone/64">
              {dictionary.footer.tagline}
            </p>
            <a
              href={getWhatsAppUrl(dictionary.common.whatsappMessage("un ramo"))}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-bone/18 px-4 py-2.5 text-sm font-semibold text-bone transition-colors duration-300 ease-soft hover:border-accent/55 hover:bg-accent/12"
            >
              <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.8} />
              {dictionary.common.primaryCta}
            </a>
          </div>

          <nav aria-label={dictionary.footer.navLabel}>
            <h2 className="eyebrow text-bone/60">{dictionary.footer.navLabel}</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 md:grid-cols-1">
              {footerNav.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="text-sm text-bone/68 transition-colors duration-300 ease-soft hover:text-bone"
                  >
                    {dictionary.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-bone/60">{dictionary.footer.contactLabel}</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <span className="block text-bone/60">
                  {dictionary.contact.channels.whatsapp.label}
                </span>
                <a
                  href={getWhatsAppUrl(dictionary.common.whatsappMessage("un ramo"))}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-1 inline-flex items-center gap-1.5 text-bone transition-colors duration-300 hover:text-accent-light"
                >
                  {dictionary.contact.channels.whatsapp.action}
                  <ExternalLink aria-hidden="true" className="size-3" strokeWidth={1.8} />
                </a>
              </li>
              <li>
                <span className="block text-bone/60">
                  {dictionary.contact.channels.phone.label}
                </span>
                <span className="mt-1 block text-bone/68">{dictionary.footer.pending}</span>
              </li>
              <li>
                <span className="block text-bone/60">
                  {dictionary.contact.channels.address.label}
                </span>
                <span className="mt-1 block text-bone/68">{dictionary.footer.pending}</span>
              </li>
              <li>
                <span className="block text-bone/60">{dictionary.footer.hoursLabel}</span>
                <span className="mt-1 block text-bone/68">{dictionary.footer.pending}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-sage/25 bg-sage/8 p-4 md:mt-16 md:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-sage-light uppercase">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-sage shadow-[0_0_0_3px_rgb(124_139_111/0.16)]"
                />
                {dictionary.footer.disclaimerTitle}
              </p>
              <p className="pretty mt-2 text-xs leading-relaxed text-bone/62 md:text-sm">
                {dictionary.footer.disclaimer}
              </p>
            </div>
            <p className="shrink-0 font-mono text-[0.6rem] tracking-[0.08em] text-bone/60 uppercase">
              {missingBusinessData.length} {dictionary.footer.missingDataLabel}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-bone/10 pt-6 text-xs text-bone/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. {dictionary.footer.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="/images/CREDITS.md"
              target="_blank"
              rel="noreferrer"
              className="transition-colors duration-300 hover:text-bone"
            >
              {dictionary.footer.credits}
            </a>
            <a
              href="#inicio"
              className="inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-bone"
            >
              {dictionary.footer.backToTop}
              <ArrowUp aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
