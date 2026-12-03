import { useEffect, useRef, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { OrderButton } from "@/components/ui/OrderButton";
import { useI18n } from "@/i18n/useI18n";
import { getWhatsAppUrl } from "@/utils/whatsapp";

const navItems = [
  { href: "#ocasiones", key: "occasions", index: "02" },
  { href: "#ramos", key: "bouquets", index: "03" },
  { href: "#como-funciona", key: "process", index: "04" },
  { href: "#suscripcion", key: "subscription", index: "05" },
  { href: "#taller", key: "workshop", index: "06" },
  { href: "#entregas", key: "delivery", index: "07" },
  { href: "#preguntas", key: "faq", index: "08" },
  { href: "#contacto", key: "contact", index: "09" },
] as const;

const desktopNavItems = navItems.filter((item) =>
  ["occasions", "bouquets", "process", "contact"].includes(item.key),
);

export function Header() {
  const { dictionary } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hasOpenedRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (menuOpen) {
      hasOpenedRef.current = true;
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
      if (hasOpenedRef.current) triggerRef.current?.focus();
    }
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/75 bg-bone/78 backdrop-blur-xl">
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
          <a
            href="#inicio"
            className="shrink-0 rounded-full transition-opacity duration-300 hover:opacity-70"
          >
            <Logo />
          </a>

          <nav aria-label={dictionary.nav.label} className="hidden items-center gap-1 md:flex">
            {desktopNavItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="rounded-full px-3 py-2 text-xs font-medium whitespace-nowrap text-ink-soft transition-colors duration-300 ease-soft hover:bg-ink/5 hover:text-ink xl:px-4 xl:text-sm"
              >
                {dictionary.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <OrderButton
                subject="un ramo por WhatsApp"
                label={dictionary.header.ctaShort}
                className="w-auto px-5"
              />
            </div>
            <a
              href={getWhatsAppUrl(dictionary.common.whatsappMessage("un ramo"))}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={dictionary.common.primaryCta}
              className="grid size-11 place-items-center rounded-full bg-accent text-bone transition-colors duration-300 ease-soft hover:bg-accent-deep md:hidden"
            >
              <MessageCircle aria-hidden="true" className="size-5" strokeWidth={1.8} />
            </a>
            <button
              ref={triggerRef}
              type="button"
              aria-label={dictionary.header.openMenu}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen(true);
              }}
              className="grid size-11 place-items-center rounded-full border border-line-strong bg-bone/65 text-ink transition-colors duration-300 ease-soft hover:bg-bone-deep md:hidden"
            >
              <Menu aria-hidden="true" className="size-5" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        aria-labelledby="mobile-menu-title"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClose={() => {
          setMenuOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-bone p-0 text-ink backdrop:bg-ink/45 backdrop:backdrop-blur-sm md:hidden"
      >
        <div className="flex min-h-dvh flex-col">
          <div className="flex h-[4.5rem] items-center justify-between border-b border-line px-4">
            <Logo />
            <button
              type="button"
              aria-label={dictionary.header.closeMenu}
              onClick={closeMenu}
              className="grid size-11 place-items-center rounded-full border border-line-strong bg-bone-soft text-ink transition-colors duration-300 ease-soft hover:bg-bone-deep"
            >
              <X aria-hidden="true" className="size-5" strokeWidth={1.7} />
            </button>
          </div>

          <div className="flex flex-1 flex-col px-4 pt-7 pb-5">
            <p id="mobile-menu-title" className="eyebrow text-ink-muted">
              {dictionary.header.menuTitle}
            </p>
            <nav aria-label={dictionary.nav.label} className="mt-5">
              <ul className="divide-y divide-line border-y border-line">
                {navItems.map((item) => (
                  <li key={item.key}>
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      className="group flex items-baseline gap-4 py-3.5 transition-colors duration-300 ease-soft hover:text-accent"
                    >
                      <span className="font-mono text-[0.65rem] tracking-[0.12em] text-ink-muted group-hover:text-accent">
                        {item.index}
                      </span>
                      <span className="text-xl font-medium tracking-[-0.035em]">
                        {dictionary.nav[item.key]}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto pt-8">
              <OrderButton subject="un ramo por WhatsApp" className="w-full" />
              <p className="mt-4 text-center text-xs leading-relaxed text-ink-muted">
                {dictionary.hero.note}
              </p>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
