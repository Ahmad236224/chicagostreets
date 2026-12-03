"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Plus, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { categories, menu, optionSummary, priceLabel, type CategoryId, type MenuItem } from "@/lib/menu";
import { useCart } from "@/lib/cart";

const order: CategoryId[] = ["deep-dish-pizza", "burgers", "pizza", "appetizers", "fries", "sandwiches", "pasta", "wrap", "beverages", "sauces"];

const cover: Partial<Record<CategoryId, string>> = {
  "deep-dish-pizza": "/images/deep-dish-chicago-special.jpg",
  burgers: "/images/molten-lava.jpg",
  pizza: "/images/pizza-chicken-tikka.jpg",
  appetizers: "/images/chicken-crispers.jpg",
  fries: "/images/loaded-fries.jpg",
  sandwiches: "/images/club-sandwich.jpg",
  pasta: "/images/fettuccine-pasta.jpg",
  wrap: "/images/chicken-crunch-wrap.jpg",
  beverages: "/images/mint-margarita.jpg",
  sauces: "/images/sauces.jpg",
};

/** Colour swatches for the dips (no product photos exist for them). */
const sauceTone: Record<number, string> = { 12174: "#f3ead2", 12175: "#5b2a17", 12176: "#8fb24f", 12177: "#d9a521" };

/** Items that need a choice (size, beef/chicken, flavours) open the sheet; the rest add in one tap. */
const needsChoice = (m: MenuItem) => m.options.some((g) => g.kind === "single" && !g.name.startsWith("Add on"));

function Row({ m }: { m: MenuItem }) {
  const { add, view } = useCart();
  return (
    <li className="min-w-0">
      <div className="group flex items-center gap-2.5 rounded-3xl bg-white p-2.5 sm:gap-4 sm:p-3 ring-1 ring-teal-dark/[0.07] transition hover:shadow-[0_12px_30px_-12px_rgb(11_79_82/0.25)] hover:ring-teal/40">
        <button type="button" onClick={() => view(m.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-4">
          <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-mist sm:size-20 md:size-24">
            {m.image ? (
              <Image src={m.image} alt="" fill sizes="96px" quality={70} className="object-cover transition duration-500 group-hover:scale-110" />
            ) : sauceTone[m.id] ? (
              <span className="grid size-full place-items-center bg-teal-dark">
                <span className="relative size-[62%] rounded-full shadow-[inset_0_-6px_10px_rgb(0_0_0/0.25),0_6px_14px_rgb(0_0_0/0.35)] ring-4 ring-white" style={{ background: sauceTone[m.id] }}>
                  <span className="absolute left-[22%] top-[18%] size-[26%] rounded-full bg-white/50 blur-[1px]" />
                </span>
              </span>
            ) : (
              <span className="display grid size-full place-items-center text-2xl text-teal">{m.name.replace(/^The /, "")[0]}</span>
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-bold leading-tight text-teal-dark sm:text-base sm:leading-snug">{m.name}</span>
            <span className="mt-1 line-clamp-2 text-xs leading-snug text-ink/55 sm:text-[13px]">{m.description ?? optionSummary(m)}</span>
            <span className="mt-1.5 block text-sm font-bold text-teal-deep">{priceLabel(m)}</span>
          </span>
        </button>
        <button
          type="button"
          onClick={() => (needsChoice(m) ? view(m.id) : add(m))}
          aria-label={needsChoice(m) ? `Choose options for ${m.name}` : `Add ${m.name} to cart`}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-teal text-white sm:size-11 shadow-md shadow-teal/30 transition hover:scale-105 hover:bg-teal-dark active:scale-95"
        >
          <Plus className="size-5" />
        </button>
      </div>
    </li>
  );
}

export default function Menu() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState<CategoryId>(order[0]);
  const chips = useRef<HTMLDivElement>(null);

  const groups = useMemo(() => {
    const term = q.trim().toLowerCase();
    return order
      .map((id) => {
        const cat = categories.find((c) => c.id === id)!;
        const items = menu.filter(
          (m) =>
            m.category === id &&
            (!term || m.name.toLowerCase().includes(term) || cat.name.toLowerCase().includes(term) || (m.description ?? "").toLowerCase().includes(term)),
        );
        return { ...cat, items };
      })
      .filter((g) => g.items.length);
  }, [q]);

  // Scroll-spy: highlight the category in view.
  useEffect(() => {
    const els = order.map((id) => document.getElementById(`cat-${id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id.replace("cat-", "") as CategoryId);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [groups]);

  // Keep the active chip visible in the strip.
  useEffect(() => {
    const nav = chips.current;
    const chip = nav?.querySelector<HTMLElement>(`[data-cat="${active}"]`);
    if (chip && nav) {
      const left = nav.scrollLeft + chip.getBoundingClientRect().left - nav.getBoundingClientRect().left - 20;
      nav.scrollTo({ left, behavior: "smooth" });
    }
  }, [active]);

  // Explore strip → jump to a category.
  useEffect(() => {
    const on = (e: Event) => {
      setQ("");
      const id = (e as CustomEvent<CategoryId>).detail;
      requestAnimationFrame(() => document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
    };
    window.addEventListener("cs:category", on);
    return () => window.removeEventListener("cs:category", on);
  }, []);

  const count = groups.reduce((a, g) => a + g.items.length, 0);

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative bg-white text-teal-dark">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.28em] text-teal-deep">The full menu</p>
            <h2 id="menu-title" className="display mt-3 text-[14vw] md:text-[6.4vw]">
              What’s your <span className="font-script text-teal">craving?</span>
            </h2>
          </div>
          <p className="max-w-xs text-[15px] leading-relaxed text-ink/60">Tap any dish to choose its size and add-ons, or hit + to drop it straight in your cart.</p>
        </div>
      </div>

      {/* Sticky search + categories */}
      <div className="sticky top-[60px] z-30 mt-8 border-y border-teal-dark/10 bg-white/95 backdrop-blur-xl md:top-[66px]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2.5 px-5 py-3 md:flex-row md:items-center md:gap-4 md:px-10">
          <label className="relative flex items-center md:w-72 md:shrink-0">
            <Search className="pointer-events-none absolute left-4 size-4 text-teal-dark/50" aria-hidden />
            <span className="sr-only">Search the menu</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search dishes…"
              className="h-11 w-full rounded-full bg-mist pl-11 pr-10 text-sm outline-none ring-teal placeholder:text-teal-dark/45 focus:ring-2"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-3 grid size-6 place-items-center rounded-full bg-teal-dark/10">
                <X className="size-3.5" />
              </button>
            )}
          </label>
          <nav ref={chips} aria-label="Menu categories" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto scroll-smooth px-5 md:mx-0 md:px-0">
            {groups.map((g) => (
              <a
                key={g.id}
                href={`#cat-${g.id}`}
                data-cat={g.id}
                onClick={() => setActive(g.id)}
                aria-current={active === g.id ? "true" : undefined}
                className={`shrink-0 rounded-full px-4 py-2.5 text-[13px] font-bold transition ${active === g.id ? "bg-teal text-white shadow-md shadow-teal/30" : "bg-mist text-teal-dark hover:bg-teal/15"}`}
              >
                {g.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pb-20 md:px-10 md:pb-28">
        {q && (
          <p className="pt-6 text-sm text-ink/55" aria-live="polite">
            {count} result{count === 1 ? "" : "s"} for “{q}”
          </p>
        )}
        {groups.length === 0 && <p className="py-24 text-center text-ink/55">No dishes match “{q}”. Try “pizza”, “beef” or “fries”.</p>}

        {groups.map((g) => (
          <section key={g.id} id={`cat-${g.id}`} aria-labelledby={`h-${g.id}`} className="scroll-mt-[175px] pt-10 md:scroll-mt-[150px] md:pt-12">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[300px_1fr] lg:gap-8">
              <motion.header
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 lg:sticky lg:top-[150px] lg:block lg:self-start"
              >
                <span className="relative block size-16 shrink-0 overflow-hidden rounded-2xl bg-teal lg:aspect-[4/5] lg:size-auto lg:w-full lg:rounded-[28px]">
                  {cover[g.id] && <Image src={cover[g.id]!} alt="" fill sizes="(min-width:1024px) 300px, 64px" quality={70} className="object-cover" />}
                </span>
                <span className="lg:mt-4 lg:block">
                  <h3 id={`h-${g.id}`} className="display text-3xl md:text-4xl">{g.name}</h3>
                  <span className="text-sm text-ink/50">
                    {g.items.length} item{g.items.length === 1 ? "" : "s"}
                  </span>
                </span>
              </motion.header>
              <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {g.items.map((m) => (
                  <Row key={m.id} m={m} />
                ))}
              </ul>
            </div>
          </section>
        ))}

        <p className="mt-14 text-center text-xs text-ink/45">Prices in PKR, from Chicago Street’s own menu. “From” prices are for the smallest size.</p>
      </div>
    </section>
  );
}
