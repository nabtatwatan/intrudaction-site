import { MapPin, MessageCircle, Phone } from "lucide-react";
import { contact, contactSection } from "../../data/siteContent";
import { ButtonLink } from "../ui/ButtonLink";
import { ContactItem } from "../ui/ContactItem";
import { SectionHeading } from "../ui/SectionHeading";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-ivory-deep py-16 md:py-24"
    >
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading id="contact-title" title={contactSection.title} />
          <p className="mt-6 max-w-lg text-lg text-ink/85">{contactSection.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={contact.phoneHref}
              variant="primary"
              icon={<Phone className="size-5" aria-hidden="true" />}
            >
              اتصل الآن
            </ButtonLink>
            <ButtonLink
              href={contact.whatsappHref}
              variant="secondary"
              external
              icon={<MessageCircle className="size-5" aria-hidden="true" />}
            >
              راسلنا على واتساب
            </ButtonLink>
          </div>
        </div>

        <ul className="grid gap-3">
          <li>
            <ContactItem
              icon={Phone}
              label="الهاتف"
              value={contact.phoneDisplay}
              href={contact.phoneHref}
              ltr
            />
          </li>
          <li>
            <ContactItem
              icon={MessageCircle}
              label="واتساب"
              value="ابدأ محادثة استفسار"
              href={contact.whatsappHref}
              external
            />
          </li>
          <li>
            <ContactItem icon={MapPin} label="الموقع" value={contact.location} />
          </li>
        </ul>
      </div>
    </section>
  );
}
