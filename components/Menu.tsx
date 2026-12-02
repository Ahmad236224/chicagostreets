"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus, Search, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { categories, formatRs, menu, optionSummary, priceLabel, ORDER_URL, type CategoryId, type MenuItem } from "@/lib/menu";

type Filter = CategoryId | "all";

function ItemModal({ m, onClose }: { m: MenuItem; onClose: () => void }) {
  const [single, setSingle] = useState<Record<string, number>>(() =>
    Object.fromEntries(m.options.filter((g) => g.kind === "single" && !g.name.startsWith("Add on")).map((g) => [g.name, 0])),
  );
  const [multi, setMulti] = useState<Record<string, boolean>>({});
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [onClose]);

  const total =
    m.price +
    m.options.reduce((sum, g) => {
      if (g.kind === "single") {
        const idx = single[g.name];
        return idx === undefined || idx < 0 ? sum : sum + g.values[idx].add;
      }
      return sum + g.values.reduce((s, v) => s + (multi[`${g.name}:${v.label}`] ? v.add : 0), 0);
    }, 0);

  const cat = categories.find((c) => c.id === m.category)!;

  return (
    <motion.div className="fixed inset-0 z-[70] flex items-end justify-center md:items-center md:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-black/75 backdrop-blur-sm" tabIndex={-1} />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="item-title"
        className="relative grid max-h-[92svh] w-full max-w-4xl grid-cols-1 overflow-hidden border border-ink bg-white text-ink md:grid-cols-2"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative h-56 bg-ink md:h-auto">
          {m.image ? (
            <Image src={m.image} alt={m.name} fill sizes="(min-width:768px) 450px, 100vw" quality={80} className="object-cover" />
          ) : (
            <div className="grid size-full place-items-center p-8 text-center">
              <span className="display text-6xl text-teal">{m.name}</span>
            </div>
          )}
          <span className="sign absolute left-4 top-4 bg-teal px-2 py-1 text-ink">{cat.name}</span>
        </div>

        <div className="flex max-h-[calc(92svh-14rem)] flex-col overflow-y-auto md:max-h-[88svh]">
          <div className="flex items-start justify-between gap-4 p-6 pb-0 md:p-8 md:pb-0">
            <div>
              <h3 id="item-title" className="display text-4xl md:text-5xl">{m.name}</h3>
              <p className="mt-2 font-semibold">{priceLabel(m)}</p>
              {m.description && <p className="mt-2 text-ink/70">{m.description}</p>}
            </div>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-paper transition hover:bg-teal hover:text-ink">
              <X className="size-5" />
            </button>
          </div>

          <div className="flex-1 space-y-6 p-6 md:p-8">
            {m.options.map((g) => (
              <fieldset key={g.name}>
                <legend className="sign mb-3 text-ink/60">
                  {g.name} {g.kind === "multi" ? "· optional" : g.name.startsWith("Add on") ? "· optional" : ""}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {g.values.map((v, idx) => {
                    const on = g.kind === "single" ? single[g.name] === idx : !!multi[`${g.name}:${v.label}`];
                    return (
                      <button
                        key={v.label}
                        type="button"
                        aria-pressed={on}
                        onClick={() =>
                          g.kind === "single"
                            ? setSingle((s) => ({ ...s, [g.name]: s[g.name] === idx && g.name.startsWith("Add on") ? -1 : idx }))
                            : setMulti((s) => ({ ...s, [`${g.name}:${v.label}`]: !s[`${g.name}:${v.label}`] }))
                        }
                        className={`rounded-full px-4 py-2.5 text-sm transition ${on ? "bg-ink text-paper" : "bg-ink/[0.06] hover:bg-ink/10"}`}
                      >
                        {v.label.trim()}
                        {v.add > 0 && <span className={on ? "text-teal" : "text-ink/50"}> +{formatRs(v.add)}</span>}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
            {m.options.length === 0 && <p className="text-ink/60">No options — straight to the good part.</p>}
          </div>

          <div className="sticky bottom-0 border-t border-ink/10 bg-white p-6 md:p-8">
            <div className="flex items-end justify-between">
              <span className="sign text-ink/60">Estimated total</span>
              <span className="display text-4xl">{formatRs(total)}</span>
            </div>
            <a
              href={m.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-teal py-4 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-ink"
            >
              Order on Chicago Street <ArrowUpRight className="size-4" />
            </a>
            <p className="mt-3 text-center text-xs text-ink/50">Choose your options again at checkout. Final price is confirmed by Chicago Street.</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const order: CategoryId[] = ["deep-dish-pizza", "burgers", "pizza", "appetizers", "fries", "sandwiches", "pasta", "wrap", "beverages", "sauces"];

const panelImage: Partial<Record<CategoryId, string>> = {
  "deep-dish-pizza": "/images/deep-dish-chicago-special.jpg",
  burgers: "/images/molten-lava.jpg",
  pizza: "/images/pizza-chicken-tikka.jpg",
  appetizers: "/images/chicken-crispers.jpg",
  fries: "/images/loaded-fries.jpg",
  sandwiches: "/images/club-sandwich.jpg",
  pasta: "/images/fettuccine-pasta.jpg",
  wrap: "/images/chicken-crunch-wrap.jpg",
};

export default function Menu() {
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<MenuItem | null>(null);
  const closeItem = useCallback(() => setOpen(null), []);
  const listRef = useRef<HTMLDivElement>(null);

  const choose = (id: Filter) => {
    setFilter(id);
    requestAnimationFrame(() => {
      const el = listRef.current;
      if (el && el.getBoundingClientRect().top < 0) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 200, behavior: "smooth" });
    });
  };

  useEffect(() => {
    const on = (e: Event) => {
      setFilter((e as CustomEvent<CategoryId>).detail);
      setQ("");
    };
    window.addEventListener("cs:category", on);
    return () => window.removeEventListener("cs:category", on);
  }, []);

  const groups = useMemo(() => {
    const term = q.trim().toLowerCase();
    return order
      .map((id, n) => {
        const cat = categories.find((c) => c.id === id)!;
        const items = menu.filter(
          (m) =>
            m.category === id &&
            (filter === "all" || filter === id) &&
            (!term ||
              m.name.toLowerCase().includes(term) ||
              cat.name.toLowerCase().includes(term) ||
              m.options.some((g) => g.values.some((v) => v.label.toLowerCase().includes(term)))),
        );
        return { ...cat, n: n + 1, items, total: menu.filter((m) => m.category === id).length };
      })
      .filter((g) => g.items.length);
  }, [filter, q]);

  const count = groups.reduce((a, g) => a + g.items.length, 0);

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative bg-white text-ink">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-teal">06 — The full menu</p>
            <h2 id="menu-title" className="display mt-5 text-[15vw] md:text-[8.6vw]">
              What’s your <br />
              <span className="text-teal">craving?</span>
            </h2>
          </div>
          <p className="max-w-xs text-[15px] leading-relaxed text-ink/70">
            Every item and price from Chicago Street’s own ordering site. Tap a dish for sizes and add-ons, or the arrow to order it.
          </p>
        </div>

        {/* Sticky tools */}
        <div className="sticky top-[64px] z-30 mt-8 flex flex-col gap-3 border-y border-ink bg-white py-3.5 md:top-[72px]">
          <div className="flex items-center justify-between gap-3">
            <span className="whitespace-nowrap text-[11px] font-extrabold uppercase tracking-[0.13em]" aria-live="polite">
              {count} item{count === 1 ? "" : "s"}
            </span>
            <label className="flex w-full max-w-[260px] items-center gap-2 border border-ink/50 px-3 py-2 focus-within:outline focus-within:outline-2 focus-within:outline-teal">
              <Search className="size-4 shrink-0 text-ink/60" aria-hidden />
              <span className="sr-only">Search the menu</span>
              <input
                type="search"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  if (e.target.value) setFilter("all");
                }}
                placeholder="Find your favourite…"
                className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-ink/45"
              />
            </label>
          </div>
          <div role="group" aria-label="Filter menu by category" className="no-scrollbar flex gap-1.5 overflow-x-auto">
            {[{ id: "all" as const, name: "All items" }, ...order.map((id) => categories.find((c) => c.id === id)!)].map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filter === c.id}
                onClick={() => choose(c.id)}
                className={`shrink-0 whitespace-nowrap border px-3.5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.04em] transition ${
                  filter === c.id ? "border-ink bg-ink text-white" : "border-ink/30 hover:border-ink hover:bg-ink hover:text-white"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Category blocks */}
        <div ref={listRef} className="mt-7 grid gap-4 pb-6">
          {groups.length === 0 && <p className="border border-dashed border-ink/40 p-9 text-center text-ink/60">No matching dishes. Try another search or category.</p>}
          {groups.map((g) => {
            const img = panelImage[g.id];
            return (
              <motion.section
                key={g.id}
                layout="position"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5% 0px" }}
                transition={{ duration: 0.55 }}
                aria-label={g.name}
                className="group/cat grid grid-cols-1 border border-ink md:min-h-[190px] md:grid-cols-[minmax(200px,31%)_1fr]"
              >
                <div className={`relative isolate flex min-h-[130px] flex-col justify-end overflow-hidden p-5 md:min-h-[180px] ${img ? "bg-ink text-white" : "bg-teal text-ink"}`}>
                  {img && (
                    <>
                      <Image src={img} alt="" fill sizes="(min-width:768px) 31vw, 100vw" quality={70} className="-z-20 object-cover opacity-70 transition duration-500 group-hover/cat:scale-105" />
                      <span className="absolute inset-0 -z-10 bg-ink/45" aria-hidden />
                    </>
                  )}
                  <span className="absolute left-5 top-3.5 text-[10px] font-black tracking-[0.12em]">/ {String(g.n).padStart(2, "0")}</span>
                  <h3 className="display text-[clamp(2.25rem,4vw,3.5rem)]">{g.name}</h3>
                  <p className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.12em]">
                    {g.total} item{g.total === 1 ? "" : "s"}
                  </p>
                </div>
                <ul className="grid min-w-0 grid-cols-1 content-center px-4 py-1 md:px-6">
                  {g.items.map((m) => (
                    <li key={m.id} className="flex min-h-[58px] min-w-0 items-center justify-between gap-3 border-b border-ink/10 py-3 last:border-b-0">
                      <button type="button" onClick={() => setOpen(m)} className="min-w-0 flex-1 text-left">
                        <span className="block text-[clamp(13px,1.5vw,16px)] font-extrabold leading-snug hover:text-teal-deep">{m.name}</span>
                        {optionSummary(m) && <span className="mt-0.5 block truncate text-xs text-ink/50">{optionSummary(m)}</span>}
                      </button>
                      <span className="flex shrink-0 items-center gap-2.5 md:gap-4">
                        <span className="whitespace-nowrap text-[13px] font-extrabold tabular-nums">{priceLabel(m)}</span>
                        <button
                          type="button"
                          onClick={() => setOpen(m)}
                          aria-label={`Sizes and add-ons for ${m.name}`}
                          className="hidden size-[31px] place-items-center rounded-full border border-ink/40 transition hover:bg-ink hover:text-white sm:grid"
                        >
                          <Plus className="size-4" />
                        </button>
                        <a
                          href={m.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Order ${m.name}`}
                          className="grid size-[31px] place-items-center rounded-full border border-ink transition hover:border-teal hover:bg-teal hover:text-white"
                        >
                          <ArrowUpRight className="size-4" />
                        </a>
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.section>
            );
          })}
        </div>

        <div className="flex flex-col items-start justify-between gap-5 pb-20 pt-4 text-xs leading-relaxed text-ink/60 md:flex-row md:items-center md:pb-28">
          <span>Prices in PKR. “From” prices are the smallest size. Options, availability and final prices are confirmed on Chicago Street’s ordering site.</span>
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[49px] shrink-0 items-center gap-6 bg-ink px-5 text-xs font-black uppercase tracking-[0.06em] text-white transition hover:-translate-y-0.5 hover:bg-teal"
          >
            Order direct <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>

      <AnimatePresence>{open && <ItemModal key={open.id} m={open} onClose={closeItem} />}</AnimatePresence>
    </section>
  );
}
