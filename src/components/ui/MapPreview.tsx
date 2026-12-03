import { useId } from "react";
import { MapPin } from "lucide-react";
import { cn } from "@/utils/cn";

type MapPreviewProps = {
  title: string;
  markerLabel: string;
  className?: string;
};

export function MapPreview({ title, markerLabel, className }: MapPreviewProps) {
  const titleId = useId();

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.25rem] border border-line bg-bone-deep",
        className,
      )}
    >
      <svg
        viewBox="0 0 640 420"
        role="img"
        aria-labelledby={titleId}
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <title id={titleId}>{title}</title>
        <rect width="640" height="420" fill="var(--color-bone-deep)" />
        <g fill="none" stroke="var(--color-line)" strokeWidth="1.1">
          <path d="M-20 76 660 34M-30 146 670 112M-10 222 650 184M0 302 680 256M10 382 690 334" />
          <path d="M68 -20 42 450M154 -10 134 440M246 -20 228 430M340 -20 322 440M438 -10 424 450M530 -20 512 440M616 -10 604 450" />
        </g>
        <g fill="var(--color-bone)" stroke="var(--color-line)" strokeWidth="1">
          <path d="M94 96h42v36H94zM166 108h48v28h-48zM266 74h62v52h-62zM460 98h54v42h-54zM-8 162h50v38H-8zM76 168h58v32H76zM176 178h82v28h-82zM292 164h58v32h-58zM394 170h54v32h-54zM480 164h58v30h-58zM572 154h42v42h-42zM52 242h62v40H52zM144 250h84v32h-84zM270 238h48v44h-48zM366 250h70v32h-70zM464 242h42v38h-42zM-8 326h56v38H-8zM92 318h72v36H92zM204 330h52v28h-52zM300 316h66v42h-66zM414 326h58v38h-58zM506 316h60v42h-60z" />
        </g>
        <g fill="var(--color-sage-soft)">
          <rect x="360" y="62" width="42" height="44" rx="9" />
          <rect x="572" y="244" width="54" height="42" rx="9" />
          <rect x="20" y="262" width="18" height="56" rx="8" />
        </g>
        <path
          d="M388 84c58 0 100 28 108 82 7 48 43 73 78 81"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2"
          strokeDasharray="4 7"
          strokeLinecap="round"
          opacity="0.55"
        />
        <g transform="translate(300 206)">
          <circle cx="0" cy="0" r="34" fill="var(--color-accent)" opacity="0.1" />
          <circle cx="0" cy="0" r="20" fill="var(--color-accent)" opacity="0.16" />
          <path
            d="M0-13c-8 0-14 5.8-14 13 0 9.7 14 22 14 22s14-12.3 14-22c0-7.2-6-13-14-13Z"
            fill="var(--color-accent)"
          />
          <circle cx="0" cy="0" r="4" fill="var(--color-bone)" />
        </g>
        <text
          x="332"
          y="248"
          fill="var(--color-ink)"
          fontFamily="var(--font-sans)"
          fontSize="13"
          fontWeight="600"
        >
          {markerLabel}
        </text>
      </svg>
      <span
        aria-hidden="true"
        className="absolute top-4 left-4 rounded-full border border-white/60 bg-bone/75 px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.1em] text-ink-muted uppercase backdrop-blur-md"
      >
        Aguascalientes · Referencia
      </span>
      <span
        aria-hidden="true"
        className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-bone/75 px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.1em] text-ink-soft uppercase backdrop-blur-md"
      >
        <MapPin className="size-3" strokeWidth={1.8} />
        AGS
      </span>
    </div>
  );
}
