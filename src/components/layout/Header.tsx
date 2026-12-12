import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "../../data/siteContent";
import { Logo } from "../brand/Logo";
import { MobileNavigation } from "./MobileNavigation";

export function Header({ activeId }: { activeId: string }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the mobile menu and returns focus to its toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the mobile menu if the viewport grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-wash/70 bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Logo tone="light" />

        <nav aria-label="التنقل الرئيسي" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active ? "location" : undefined}
                    className={`relative block px-4 py-2 text-base transition-colors motion-reduce:transition-none ${
                      active
                        ? "font-extrabold text-forest after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:bg-gold"
                        : "font-medium text-ink/80 hover:text-forest"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="flex size-11 items-center justify-center rounded-md border border-wash text-forest md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>

      <MobileNavigation
        id="mobile-nav"
        open={open}
        activeId={activeId}
        onNavigate={() => setOpen(false)}
      />
    </header>
  );
}
