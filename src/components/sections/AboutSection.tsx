import { about } from "../../data/siteContent";
import { Photo } from "../ui/Photo";
import { SectionHeading } from "../ui/SectionHeading";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-16 md:py-24">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="w-full max-w-xl overflow-hidden rounded-lg bg-wash/40 lg:max-w-none">
          <Photo
            photo={about.photo}
            sizes="(min-width: 1024px) 520px, 92vw"
            className="aspect-[576/340] w-full object-cover"
          />
        </div>

        <div>
          <SectionHeading id="about-title" title={about.title} />
          <div className="mt-6 space-y-4 text-lg text-ink/85">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-wash pt-6 sm:grid-cols-2">
            {about.facts.map((fact) => (
              <div key={fact.label} className={fact.wide ? "sm:col-span-2" : undefined}>
                <dt className="text-sm font-medium text-leaf">{fact.label}</dt>
                <dd className="mt-1 font-bold text-forest">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
