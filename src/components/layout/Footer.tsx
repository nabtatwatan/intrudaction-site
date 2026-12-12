import { MapPin, MessageCircle, Phone } from "lucide-react";
import { brand, contact, footerText, navItems } from "../../data/siteContent";
import { Logo } from "../brand/Logo";

const linkClass =
  "inline-flex min-h-10 items-center gap-2 text-ivory/85 transition-colors hover:text-gold motion-reduce:transition-none";

export function Footer() {
  return (
    <footer data-tone="dark" className="bg-forest text-ivory">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1.2fr] md:py-16">
        <div>
          <Logo tone="dark" />
          <p className="mt-5 max-w-sm text-ivory/80">{footerText}</p>
        </div>

        <nav aria-label="روابط التذييل">
          <h2 className="mb-3 text-lg font-extrabold text-gold">روابط سريعة</h2>
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 text-lg font-extrabold text-gold">تواصل معنا</h2>
          <ul>
            <li>
              <a href={contact.phoneHref} className={linkClass}>
                <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
                <bdi dir="ltr">{contact.phoneDisplay}</bdi>
              </a>
            </li>
            <li>
              <a
                href={contact.whatsappHref}
                className={linkClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="size-4 shrink-0 text-gold" aria-hidden="true" />
                واتساب
                <span className="sr-only"> (يفتح في نافذة جديدة)</span>
              </a>
            </li>
            <li className="flex min-h-10 items-center gap-2 text-ivory/85">
              <MapPin className="size-4 shrink-0 text-gold" aria-hidden="true" />
              {contact.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <p className="container-x py-5 text-sm text-ivory/70">
          © {new Date().getFullYear()} {brand.nameAr}. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
