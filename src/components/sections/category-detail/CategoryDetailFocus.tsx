import { CategoryItem } from "@/data/categories";

type CategoryDetailFocusProps = {
  category: CategoryItem;
};

export default function CategoryDetailFocus({
  category,
}: CategoryDetailFocusProps) {
  return (
    <section className="px-6 pb-14">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold text-[var(--primary)] text-grey">
          Focus Areas
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-[var(--text-title)] md:text-3xl">
          Area yang ditampilkan
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">
          {category.focus.map((item) => (
            <div
              key={item}
              className="rounded-xl border border-[var(--line-default)] bg-red px-4 py-3 text-sm font-medium text-[var(--text-title)] shadow-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}