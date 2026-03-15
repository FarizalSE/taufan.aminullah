import Image from "next/image";
import Link from "next/link";
import { CategoryItem } from "@/data/categories";
import { ChevronDoubleLeftIcon } from "@heroicons/react/24/outline";

type CategoryDetailHeroProps = {
  category: CategoryItem;
};

export default function CategoryDetailHero({
  category,
}: CategoryDetailHeroProps) {
  return (
    <section className="px-6 pt-10 md:pt-14">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-6 inline-flex rounded-xl border border-[var(--line-default)] px-4 py-2 text-sm font-medium text-[var(--text-title)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          <ChevronDoubleLeftIcon className="mr-2 h-5 w-5" />
          Kembali
        </Link>

        <div className="relative overflow-hidden rounded-[28px] border border-[var(--line-default)]">
          <div className="relative h-[320px] w-full md:h-[500px]">
            <Image
              src={category.image}
              alt={category.title}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
              <p className="text-sm font-medium text-white/80">Category Detail</p>
              <h1 className="mt-2 text-3xl font-semibold leading-tight text-white md:text-5xl">
                {category.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/80 md:text-base">
                {category.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}