import type { SiteImage } from "@/constants/media";
import { cn } from "@/utils/cn";

type PhotoProps = {
  image: SiteImage;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

export function Photo({
  image,
  alt,
  sizes,
  priority = false,
  className,
  imageClassName,
}: PhotoProps) {
  return (
    <picture className={cn("block h-full w-full", className)}>
      <source type="image/avif" srcSet={image.avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={image.srcSet} sizes={sizes} />
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={cn("h-full w-full object-cover", imageClassName)}
      />
    </picture>
  );
}
