"use client";

import { motion } from "motion/react";
import { Beef, CakeSlice, Cookie, CupSoda, Pizza, Sandwich, Soup, UtensilsCrossed } from "lucide-react";
import type { ComponentType } from "react";
import type { CategoryId } from "@/lib/menu";

const cats: { id: CategoryId; label: string; line: string; Icon: ComponentType<{ className?: string }> }[] = [
  { id: "deep-dish-pizza", label: "Deep Dish", line: "Baked tall. Pulled long.", Icon: CakeSlice },
  { id: "burgers", label: "Burgers", line: "Beef or chicken.", Icon: Beef },
  { id: "pizza", label: "Pizza", line: '5" · 7" · 10"', Icon: Pizza },
  { id: "fries", label: "Loaded Fries", line: "Plain to loaded.", Icon: UtensilsCrossed },
  { id: "sandwiches", label: "Sandwiches", line: "Club & Chicago.", Icon: Sandwich },
  { id: "pasta", label: "Pasta", line: "Creamy fettuccine.", Icon: Soup },
  { id: "appetizers", label: "Appetizers", line: "Crispers & sticks.", Icon: Cookie },
  { id: "beverages", label: "Drinks", line: "Shakes & margaritas.", Icon: CupSoda },
];

export function openMenuCategory(id: CategoryId) {
  window.dispatchEvent(new CustomEvent("cs:category", { detail: id }));
  document.getElementById("menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Explore() {
  return (
    <section id="explore" aria-labelledby="explore-title" className="relative bg-white text-ink">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-14 md:px-10 lg:grid-cols-[0.8fr_1.6fr] lg:py-16">
        <div>
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-teal">01 — Explore our food</p>
          <h2 id="explore-title" className="display mt-3 text-[13vw] sm:text-6xl lg:text-[4.4vw]">
            Bold flavours. <br />
            Big cravings.
          </h2>
        </div>
        <ul className="no-scrollbar -mx-5 flex overflow-x-auto px-5 lg:mx-0 lg:grid lg:grid-cols-8 lg:overflow-visible lg:px-0">
          {cats.map((c, n) => (
            <motion.li
              key={c.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: n * 0.05, duration: 0.5 }}
              className="shrink-0 border-ink/10 [&:not(:first-child)]:border-l"
            >
              <button type="button" onClick={() => openMenuCategory(c.id)} className="group flex w-28 flex-col items-center px-2 py-2 text-center lg:w-full">
                <span className="grid size-14 place-items-center rounded-full text-teal transition group-hover:-translate-y-1 group-hover:bg-teal group-hover:text-white">
                  <c.Icon className="size-7" />
                </span>
                <span className="mt-2 text-sm font-bold leading-tight">{c.label}</span>
                <span className="mt-1 text-[11px] leading-snug text-ink/55">{c.line}</span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
