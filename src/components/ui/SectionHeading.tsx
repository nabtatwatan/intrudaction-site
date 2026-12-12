type Props = {
  id: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({ id, title, description, tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <div className="max-w-2xl">
      <span aria-hidden="true" className="mb-4 block h-1 w-12 bg-gold" />
      <h2
        id={id}
        className={`text-3xl font-extrabold md:text-4xl ${dark ? "text-ivory" : "text-forest"}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg ${dark ? "text-ivory/80" : "text-ink/75"}`}>{description}</p>
      )}
    </div>
  );
}
