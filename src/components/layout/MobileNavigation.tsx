import { Phone } from "lucide-react";
import { contact, navItems } from "../../data/siteContent";

type Props = {
  id: string;
  open: boolean;
  activeId: string;
  onNavigate: () => void;
};

export function MobileNavigation({ id, open, activeId, onNavigate }: Props) {
  return (
    <nav
      id={id}
      hidden={!open}
      aria-label="قائمة التنقل للجوال"
      className="border-t border-wash/70 bg-ivory md:hidden"
    >
      <ul className="container-x py-2">
        {navItems.map((item) => {
          const active = activeId === item.id;
          return (
            <li key={item.id} className="border-b border-wash/50 last:border-b-0">
              <a
                href={`#${item.id}`}
                onClick={onNavigate}
                aria-current={active ? "location" : undefined}
                className={`flex min-h-14 items-center justify-between text-lg ${
                  active ? "font-extrabold text-forest" : "font-medium text-ink/85"
                }`}
              >
                {item.label}
                {active && <span aria-hidden="true" className="h-0.5 w-6 bg-gold" />}
              </a>
            </li>
          );
        })}
      </ul>
      <div className="container-x pb-5 pt-2">
        <a
          href={contact.phoneHref}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-forest px-6 text-base font-bold text-ivory"
        >
          <Phone className="size-5" aria-hidden="true" />
          اتصل بنا
        </a>
      </div>
    </nav>
  );
}
