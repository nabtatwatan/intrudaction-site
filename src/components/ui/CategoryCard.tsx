import type { Category } from "../../data/siteContent";
import { Photo } from "./Photo";

/**
 * Informational category card — not a purchasable product.
 * Horizontal on phones (compact), vertical from the `sm` breakpoint up.
 */
export function CategoryCard({ category }: { category: Category }) {
  const Icon = category.icon;
  return (
    <article className="group flex h-full overflow-hidden rounded-lg border border-wash/70 bg-ivory sm:flex-col">
      <div className="relative min-h-36 w-[40%] shrink-0 overflow-hidden bg-forest sm:aspect-[4/3] sm:min-h-0 sm:w-auto">
        {category.photo ? (
          <Photo
            photo={category.photo}
            sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 40vw"
            className="absolute inset-0 size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 sm:static"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gold sm:static sm:size-full">
            <Icon className="size-10 sm:size-16" strokeWidth={1.1} aria-hidden="true" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-xl font-extrabold text-forest">{category.title}</h3>
        <span
          aria-hidden="true"
          className="mt-2 block h-0.5 w-8 bg-gold transition-all duration-300 motion-safe:group-hover:w-14"
        />
        <p className="mt-3 text-ink/75">{category.description}</p>
      </div>
    </article>
  );
}
