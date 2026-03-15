import Link from "next/link";
import { CategoryItem } from "@/data/categories";

type CategoryDetailCTAProps = {
  category: CategoryItem;
};

export default function CategoryDetailCTA({
  category,
}: CategoryDetailCTAProps) {
  return (
    <section className="px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[28px] bg-black px-6 py-10 md:px-10 md:py-14">
          <p className="text-sm font-semibold text-[var(--primary)]">
            Explore More
          </p>

          <h2 className="mt-3 max-w-2xl text-2xl font-semibold leading-tight text-white md:text-4xl">
            Kamu sedang melihat kategori {category.title}
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 md:text-base">
            Lanjutkan eksplorasi visual, atau kembali ke halaman utama untuk
            melihat kategori lainnya.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-medium text-[var(--primary-foreground)] transition hover:opacity-90"
            >
              Kembali ke Home
            </Link>

            <Link
              href="/#about"
              className="inline-flex rounded-xl border border-white/20 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}