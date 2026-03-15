"use client";

import { useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { CategoryItem } from "@/data/categories";
import CategorySliderItem from "./CategorySliderItem";

type CategorySliderProps = {
  items: CategoryItem[];
};

export default function CategorySlider({ items }: CategorySliderProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<number>(items[0]?.id ?? 0);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const amount = 260;
    scrollRef.current.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Scroll left"
          onClick={() => scroll("left")}
          className="hidden h-12 w-12 items-center justify-center rounded-full border border-[var(--line-default)] bg-white text-[var(--text-title)] shadow-sm transition hover:border-[var(--primary)] hover:text-[var(--primary)] md:inline-flex"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>

        <div
          ref={scrollRef}
          className="
            no-scrollbar flex flex-1 gap-3 overflow-x-auto scroll-smooth
            py-1
          "
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="shrink-0"
              onClick={() => setActiveId(item.id)}
            >
              <CategorySliderItem item={item} active={item.id === activeId} />
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Scroll right"
          onClick={() => scroll("right")}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line-default)] bg-white text-[var(--text-title)] shadow-sm transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}