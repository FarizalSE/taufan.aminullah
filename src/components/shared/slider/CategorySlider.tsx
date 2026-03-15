"use client";

import { useRef, useState } from "react";
import { CategoryItem } from "@/data/categories";
import CategorySliderItem from "./CategorySliderItem";
import { ChevronDoubleRightIcon } from "@heroicons/react/24/outline";

type CategorySliderProps = {
  items: CategoryItem[];
};

export default function CategorySlider({ items }: CategorySliderProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<number>(items?.[0]?.id ?? 0);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "right" ? 260 : -260,
      behavior: "smooth",
    });
  };

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="relative">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Scroll left"
          onClick={() => scroll("left")}
          className="hidden h-12 w-12 items-center justify-center rounded-full border border-[var(--line-default)] text-[var(--text-title)] shadow-sm transition hover:border-[var(--primary)] hover:text-[var(--primary)] md:inline-flex"
        >
           <ChevronDoubleRightIcon className="h-5 w-5 rotate-180" />    
        </button>

        <div
          ref={scrollRef}
          className="no-scrollbar flex flex-1 gap-3 overflow-x-auto scroll-smooth py-1 bg-tarnsparent"
        >
          {items.map((item) => (
            <CategorySliderItem
              key={item.id}
              item={item}
              active={item.id === activeId}
              onClick={() => setActiveId(item.id)}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Scroll right"
          onClick={() => scroll("right")}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line-default)] text-[var(--text-title)] shadow-sm transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
            <ChevronDoubleRightIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}