import { brand } from "../../data/siteContent";

type Props = {
  /** Surface the logo sits on */
  tone: "light" | "dark";
  href?: string;
};

/**
 * Renders the approved logo file when one is configured in `brand.logo`.
 * Until then it shows a plain typographic wordmark so the layout is final.
 */
export function Logo({ tone, href = "#home" }: Props) {
  const asset = tone === "light" ? brand.logo.onLight : brand.logo.onDark;
  const dark = tone === "dark";

  return (
    <a
      href={href}
      aria-label={`${brand.nameAr} – الرئيسية`}
      className="inline-flex items-center"
    >
      {asset ? (
        <img src={asset} alt={brand.nameAr} height={48} className="h-12 w-auto" />
      ) : (
        <span className="flex flex-col leading-none">
          <span className={`text-[1.7rem] font-extrabold ${dark ? "text-ivory" : "text-forest"}`}>
            نبتة وطن
          </span>
          <span
            className={`latin mt-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] ${dark ? "text-ivory/75" : "text-ink/70"}`}
            dir="ltr"
          >
            {brand.nameEn}
          </span>
          <span aria-hidden="true" className="mt-1.5 block h-[3px] w-10 bg-gold" />
        </span>
      )}
    </a>
  );
}
