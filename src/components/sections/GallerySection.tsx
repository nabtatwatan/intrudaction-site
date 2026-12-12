import { gallery } from "../../data/siteContent";
import { GalleryItem } from "../ui/GalleryItem";
import { SectionHeading } from "../ui/SectionHeading";

export function GallerySection() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading
          id="gallery-title"
          title={gallery.title}
          description={gallery.description}
        />
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 lg:grid-cols-4">
          {gallery.items.map((item) => (
            <li key={item.photo.name}>
              <GalleryItem item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
