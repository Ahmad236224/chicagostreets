"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { menu, type CategoryId } from "@/lib/menu";
import { RevealLines, SectionTag } from "./ui";

const cats: { label: string; id: CategoryId; img: string; tag: string }[] = [
  { label: "Deep Dish Pizza", id: "deep-dish-pizza", img: "/images/deep-dish-spicy-bbq.jpg", tag: "The signature" },
  { label: "Burgers", id: "burgers", img: "/images/smoke-house.jpg", tag: "Beef or chicken" },
  { label: "Classic Pizza", id: "pizza", img: "/images/pizza-spicy-bbq.jpg", tag: '5" · 7" · 10"' },
  { label: "Pasta", id: "pasta", img: "/images/fettuccine-pasta.jpg", tag: "Fettuccine" },
  { label: "Sandwiches", id: "sandwiches", img: "/images/club-sandwich.jpg", tag: "Stacked high" },
  { label: "Wraps", id: "wrap", img: "/images/chicken-crunch-wrap.jpg", tag: "Crunch wrap" },
  { label: "Loaded Fries", id: "fries", img: "/images/loaded-fries.jpg", tag: "Plain to loaded" },
  { label: "Appetizers", id: "appetizers", img: "/images/cheezy-sticks.jpg", tag: "Pull apart" },
];

export function openMenuCategory(id: CategoryId) {
  window.dispatchEvent(new CustomEvent("cs:category", { detail: id }));
  document.getElementById("menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Categories() {
  const [hover, setHover] = useState<number | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 160, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 160, damping: 20 });

  return (
    <section id="explore" aria-labelledby="explore-title" className="relative overflow-hidden bg-coal py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionTag n="01">Explore our food</SectionTag>
            <h2 id="explore-title" className="display mt-6 text-[15vw] md:text-[8.5vw]">
              <RevealLines lines={["Pick your", <span key="c" className="text-teal">craving.</span>]} />
            </h2>
          </div>
          <p className="max-w-sm text-paper/70">
            Eight ways to go big. Tap a category to jump straight into that part of the menu.
          </p>
        </div>

        {/* Desktop: oversized typographic list with cursor-following photo */}
        <div
          className="relative mt-16 hidden md:block"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            x.set(e.clientX - r.left);
            y.set(e.clientY - r.top);
          }}
          onPointerLeave={() => setHover(null)}
        >
          <ul className="border-t border-paper/10">
            {cats.map((c, n) => {
              const count = menu.filter((m) => m.category === c.id).length;
              return (
                <li key={c.id} className="border-b border-paper/10">
                  <button
                    type="button"
                    onPointerEnter={() => setHover(n)}
                    onFocus={() => setHover(n)}
                    onClick={() => openMenuCategory(c.id)}
                    className="group relative flex w-full items-center gap-8 py-5 text-left"
                  >
                    <span className="sign w-10 text-paper/40">0{n + 1}</span>
                    <span
                      className={`display text-[6.6vw] leading-[0.95] transition-all duration-500 ease-out-expo ${
                        hover === null ? "text-paper" : hover === n ? "translate-x-6 text-teal" : "text-paper/20"
                      }`}
                    >
                      {c.label}
                    </span>
                    <span className="ml-auto flex items-center gap-6">
                      <span className="sign text-paper/50">{c.tag}</span>
                      <span className="sign text-paper/50">{count} items</span>
                      <span className="grid size-12 place-items-center rounded-full ring-1 ring-paper/20 transition group-hover:rotate-45 group-hover:bg-teal group-hover:text-ink group-hover:ring-teal">
                        <ArrowUpRight className="size-5" />
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-10 h-[340px] w-[272px] -translate-x-1/2 -translate-y-1/2"
            style={{ x, y }}
          >
            <AnimatePresence>
              {hover !== null && (
                <motion.div
                  key={hover}
                  className="absolute inset-0 overflow-hidden"
                  initial={{ clipPath: "inset(50% 50% 50% 50%)", rotate: -6 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", rotate: 4 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image src={cats[hover].img} alt="" fill sizes="272px" quality={70} className="object-cover" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Mobile / tablet: swipeable poster strip */}
        <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 md:hidden">
          {cats.map((c, n) => (
            <button
              type="button"
              key={c.id}
              onClick={() => openMenuCategory(c.id)}
              className="relative aspect-[3/4] w-[68vw] shrink-0 snap-start overflow-hidden text-left"
            >
              <Image src={c.img} alt="" fill sizes="68vw" quality={70} className="object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <span className="sign absolute left-4 top-4 bg-teal px-2 py-1 text-ink">0{n + 1}</span>
              <span className="absolute inset-x-4 bottom-4">
                <span className="sign block text-teal">{c.tag}</span>
                <span className="display mt-1 block text-5xl">{c.label}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
