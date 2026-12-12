import type { ReactNode } from "react";

type Props = {
  href: string;
  variant: "primary" | "secondary";
  /** Surface the button sits on */
  tone?: "light" | "dark";
  external?: boolean;
  icon?: ReactNode;
  children: ReactNode;
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 text-base font-bold transition-colors motion-reduce:transition-none";

const styles = {
  "primary-dark": "bg-gold text-forest hover:bg-ivory",
  "secondary-dark": "border border-ivory/50 text-ivory hover:bg-ivory/10",
  "primary-light": "bg-forest text-ivory hover:bg-leaf",
  "secondary-light": "border border-forest/40 text-forest hover:bg-forest/5",
} as const;

export function ButtonLink({
  href,
  variant,
  tone = "light",
  external = false,
  icon,
  children,
}: Props) {
  const key = `${variant}-${tone}` as const;
  return (
    <a
      href={href}
      className={`${base} ${styles[key]}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {icon}
      {children}
      {external && <span className="sr-only"> (يفتح في نافذة جديدة)</span>}
    </a>
  );
}
