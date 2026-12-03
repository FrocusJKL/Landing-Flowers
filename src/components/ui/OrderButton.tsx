import { MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useI18n } from "@/i18n/useI18n";
import { cn } from "@/utils/cn";
import { getWhatsAppUrl } from "@/utils/whatsapp";

type OrderButtonProps = {
  subject: string;
  label?: string;
  className?: string;
  variant?: "primary" | "secondary";
  hideIcon?: boolean;
  context?: string;
};

export function OrderButton({
  subject,
  label,
  className,
  variant = "primary",
  hideIcon = false,
  context,
}: OrderButtonProps) {
  const { dictionary } = useI18n();
  const visibleLabel = label ?? dictionary.common.orderItem;

  return (
    <ButtonLink
      href={getWhatsAppUrl(dictionary.common.whatsappMessage(subject))}
      target="_blank"
      rel="noreferrer noopener"
      variant={variant}
      className={cn("w-full", className)}
    >
      {!hideIcon ? <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.8} /> : null}
      {visibleLabel}
      {context ? <span className="sr-only">: {context}</span> : null}
    </ButtonLink>
  );
}
