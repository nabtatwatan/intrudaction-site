import { categories } from "../../data/siteContent";
import { CategoryCard } from "../ui/CategoryCard";
import { SectionHeading } from "../ui/SectionHeading";

export function CategoriesSection() {
  return (
    <section
      id="products"
      aria-labelledby="products-title"
      className="bg-ivory-deep py-16 md:py-24"
    >
      <div className="container-x">
        <SectionHeading
          id="products-title"
          title="منتجاتنا"
          description="فئات نشاطنا في الخضروات والفواكه والمواد الغذائية والمخبوزات."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <li key={category.id}>
              <CategoryCard category={category} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
