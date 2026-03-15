import Image from "next/image";
import { CategoryItem } from "@/data/categories";

type CategoryDetailGalleryProps = {
  category: CategoryItem;
};

export default function CategoryDetailGallery({
  category,
}: CategoryDetailGalleryProps) {
  return (
    <section className="bg-grey px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold text-[var(--primary)]">
          Gallery
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-[var(--text-title)] md:text-3xl">
          Showcase visual
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {category.gallery.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-[var(--line-default)] bg-transparent shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-[240px] w-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-4">
                <h3 className="text-base font-semibold text-[var(--text-title)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-disable)]">
                  Preview visual untuk kategori {category.title}.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}