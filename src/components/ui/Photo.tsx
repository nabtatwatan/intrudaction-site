import type { PhotoSource } from "../../data/siteContent";

type Props = {
  photo: PhotoSource;
  /** `sizes` attribute describing the rendered width at each breakpoint */
  sizes: string;
  /** Above-the-fold images load eagerly with high fetch priority */
  priority?: boolean;
  className?: string;
};

const base = import.meta.env.BASE_URL;

export function Photo({ photo, sizes, priority = false, className }: Props) {
  const url = (w: number) => `${base}images/${photo.name}-${w}.webp`;
  return (
    <img
      src={url(576)}
      srcSet={`${url(288)} 288w, ${url(576)} 576w`}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}
