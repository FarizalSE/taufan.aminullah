import { categories } from "@/data/categories";
import CategorySlider from "@/components/shared/slider/CategorySlider";

export default function CategorySliderSection() {
  return (
    <section className="bg-transparent py-6">
      <div className="mx-auto max-w-[1600px] px-6">
        <CategorySlider items={categories} />
      </div>
    </section>
  );
}