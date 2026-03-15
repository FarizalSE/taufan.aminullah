import { notFound } from "next/navigation";
import { categories } from "@/data/categories";
import CategoryDetailHero from "@/components/sections/category-detail/CategoryDetailHero";
import CategoryDetailInfo from "@/components/sections/category-detail/CategoryDetailInfo";
import CategoryDetailFocus from "@/components/sections/category-detail/CategoryDetailFocus";
import CategoryDetailGallery from "@/components/sections/category-detail/CategoryDetailGalery";
import CategoryDetailCTA from "@/components/sections/category-detail/CategoryDetailCTA";

type CategoryDetailPageProps = {
  params: {
    slug: string;
  };
};

export default async function CategoryDetailPage({
  params,
}: CategoryDetailPageProps) {
  const { slug } = await params;

  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <CategoryDetailHero category={category} />
      <CategoryDetailInfo category={category} />
      <CategoryDetailFocus category={category} />
      <CategoryDetailGallery category={category} />
      <CategoryDetailCTA category={category} />
    </main>
  );
}