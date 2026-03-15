"use client";

import { useState } from "react";
import NavbarItem from "./NavbarItem";
import { navItems } from "@/data/navbar";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-xl font-bold text-black">
          Taufan Aminullah
        </a>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <NavbarItem
              key={item.href}
              label={item.label}
              href={item.href}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-md border border-gray-200 px-3 py-2 text-sm md:hidden"
        >
          {isOpen ? "Tutup" : "Menu"}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-gray-200 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavbarItem
                key={item.href}
                label={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
              />
            ))}
          </div>
        </div>
      )}
    </header>
  );
}