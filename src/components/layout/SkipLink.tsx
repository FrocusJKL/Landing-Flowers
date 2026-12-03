import { useI18n } from "@/i18n/useI18n";

export function SkipLink() {
  const { dictionary } = useI18n();

  return (
    <a
      href="#contenido"
      className="fixed top-4 left-4 z-[100] -translate-y-24 rounded-full border border-ink bg-ink px-5 py-3 text-sm font-semibold text-bone shadow-lift transition-transform duration-300 ease-soft focus:translate-y-0"
    >
      {dictionary.common.skipToContent}
    </a>
  );
}
