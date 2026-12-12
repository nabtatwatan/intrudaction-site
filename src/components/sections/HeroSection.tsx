import { MapPin } from "lucide-react";
import { contact, hero } from "../../data/siteContent";
import { ButtonLink } from "../ui/ButtonLink";
import { Photo } from "../ui/Photo";

export function HeroSection() {
  const [main, second, third] = hero.photos;
  const frame = "overflow-hidden rounded-lg bg-forest";

  return (
    <section
      id="home"
      data-tone="dark"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-forest text-ivory"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 -start-36 size-[30rem] rounded-full bg-leaf/20"
      />

      <div className="container-x relative grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-28">
        <div>
          <p className="mb-5 flex items-center gap-2 text-sm text-ivory/80">
            <MapPin className="size-4 text-gold" aria-hidden="true" />
            {contact.location}
          </p>
          <h1 id="hero-title">
            <span className="block text-6xl font-extrabold md:text-7xl">{hero.title}</span>
            <span className="mt-4 block text-2xl font-medium text-gold md:text-3xl">
              {hero.tagline}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ivory/85 md:text-xl">{hero.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#products" variant="primary" tone="dark">
              تعرّف على منتجاتنا
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary" tone="dark">
              تواصل معنا
            </ButtonLink>
          </div>
        </div>

        <div className="grid w-full max-w-xl grid-cols-2 gap-3 lg:max-w-none">
          <div className={`col-span-2 aspect-[16/10] ${frame}`}>
            <Photo
              photo={main}
              priority
              sizes="(min-width: 1024px) 560px, 92vw"
              className="size-full object-cover object-bottom"
            />
          </div>
          <div className={`aspect-[4/3] ${frame}`}>
            <Photo
              photo={second}
              priority
              sizes="(min-width: 1024px) 275px, 46vw"
              className="size-full object-cover"
            />
          </div>
          <div className={`aspect-[4/3] ${frame}`}>
            <Photo
              photo={third}
              priority
              sizes="(min-width: 1024px) 275px, 46vw"
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
