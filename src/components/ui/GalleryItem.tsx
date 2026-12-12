import type { GalleryPhoto } from "../../data/siteContent";
import { Photo } from "./Photo";

export function GalleryItem({ item }: { item: GalleryPhoto }) {
  return (
    <figure className="group">
      <div className="aspect-[4/3] overflow-hidden rounded-lg bg-wash/40">
        <Photo
          photo={item.photo}
          sizes="(min-width: 1024px) 270px, (min-width: 640px) 30vw, 46vw"
          className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>
      <figcaption className="mt-2 text-sm font-medium text-ink/75">{item.caption}</figcaption>
    </figure>
  );
}
