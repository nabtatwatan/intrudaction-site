import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  /** Render the value left-to-right (phone numbers) */
  ltr?: boolean;
};

const shell =
  "flex items-center gap-4 rounded-lg border border-wash/70 bg-ivory p-4 sm:p-5";

export function ContactItem({ icon: Icon, label, value, href, external, ltr }: Props) {
  const content = (
    <>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-forest text-gold">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <span className="flex flex-col">
        <span className="text-sm text-ink/70">{label}</span>
        <span className="text-lg font-bold text-forest">
          {ltr ? <bdi dir="ltr">{value}</bdi> : value}
        </span>
      </span>
    </>
  );

  if (!href) return <div className={shell}>{content}</div>;

  return (
    <a
      href={href}
      className={`${shell} transition-colors hover:border-leaf motion-reduce:transition-none`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
      {external && <span className="sr-only"> (يفتح في نافذة جديدة)</span>}
    </a>
  );
}
