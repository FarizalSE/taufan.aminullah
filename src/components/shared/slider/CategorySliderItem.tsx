import Image from "next/image";
import Link from "next/link";
import { CategoryItem } from "@/data/categories";

type CategorySliderItemProps = {
  item: CategoryItem;
  active?: boolean;
  onClick?: () => void;
};

export default function CategorySliderItem({
  item,
  active = false,
  onClick,
}: CategorySliderItemProps) {
  return (
    <Link
      href={`/./categories/${item.slug}`}
      onClick={onClick}
      className={`
        group relative block h-14 min-w-[170px] overflow-hidden rounded-xl
        border transition-all duration-300
        ${active ? "border-transparent ring-2 ring-[#2563eb]" : "border-black/10"}
      `}
    >
      <div className="absolute inset-0">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover"
        />
      </div>

      <div
        className={`
          absolute inset-0
          ${active ? "bg-blue-600/70" : "bg-black/45"}
          transition-all duration-300
        `}
      />

      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <span className="text-sm font-semibold text-white md:text-[15px]">
          {item.title}
        </span>
      </div>
    </Link>
  );
}