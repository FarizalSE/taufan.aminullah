import { CategoryItem } from "@/data/categories";

type CategoryDetailInfoProps = {
  category: CategoryItem;
};

export default function CategoryDetailInfo({
  category,
}: CategoryDetailInfoProps) {
  return (
    <section className="px-6 py-14">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold text-[var(--primary)]">
            Overview
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-[var(--text-title)] md:text-3xl">
            Tentang kategori ini
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-[var(--text-disable)] md:text-base">
            {category.longDescription}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
          <div className="rounded-2xl border border-[var(--line-default)] bg-grey p-5 shadow-sm">
            <p className="text-sm font-medium text-[var(--text-disable)]">
              Total Fokus
            </p>
            <h3 className="mt-2 text-3xl font-semibold text-[var(--text-title)]">
              {category.focus.length}
            </h3>
          </div>

          <div className="rounded-2xl border border-[var(--line-default)] bg-grey p-5 shadow-sm">
            <p className="text-sm font-medium text-[var(--text-disable)]">
              Gallery Preview
            </p>
            <h3 className="mt-2 text-3xl font-semibold text-[var(--text-title)]">
              {category.gallery.length}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}