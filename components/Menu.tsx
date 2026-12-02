"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus, Search, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { categories, formatRs, menu, optionSummary, priceLabel, ORDER_URL, type CategoryId, type MenuItem } from "@/lib/menu";
import { SectionTag } from "./ui";

type Filter = CategoryId | "all";

function Thumb({ m, className = "" }: { m: MenuItem; className?: string }) {
  if (m.image) {
    return (
      <div className={`relative overflow-hidden bg-ink ${className}`}>
        <Image src={m.image} alt="" fill sizes="160px" quality={70} className="object-cover transition duration-700 group-hover:scale-110" />
      </div>
    );
  }
  const initials = m.name
    .replace(/^The /, "")
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div className={`grid place-items-center bg-ink text-teal ${className}`} aria-hidden>
      <span className="display text-3xl">{initials}</span>
    </div>
  );
}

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
        className="relative grid max-h-[92svh] w-full max-w-4xl grid-cols-1 overflow-hidden bg-paper text-ink md:grid-cols-2"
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

          <div className="sticky bottom-0 border-t border-ink/10 bg-paper p-6 md:p-8">
            <div className="flex items-end justify-between">
              <span className="sign text-ink/60">Estimated total</span>
              <span className="display text-4xl">{formatRs(total)}</span>
            </div>
            <a
              href={m.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-teal py-4 text-sm font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-ink hover:text-teal"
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

export default function Menu() {
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<MenuItem | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const closeItem = useCallback(() => setOpen(null), []);

  const choose = (id: Filter) => {
    setFilter(id);
    requestAnimationFrame(() => {
      const el = listRef.current;
      if (el && el.getBoundingClientRect().top < 0) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 150, behavior: "smooth" });
      }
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

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return menu.filter(
      (m) =>
        (filter === "all" || m.category === filter) &&
        (!term ||
          m.name.toLowerCase().includes(term) ||
          categories.find((c) => c.id === m.category)!.name.toLowerCase().includes(term) ||
          m.options.some((g) => g.values.some((v) => v.label.toLowerCase().includes(term)))),
    );
  }, [filter, q]);

  const groups = categories
    .map((c) => ({ ...c, items: results.filter((m) => m.category === c.id) }))
    .filter((g) => g.items.length);

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative bg-paper text-ink">
      <div className="mx-auto max-w-[1500px] px-5 pt-24 md:px-10 md:pt-32">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionTag n="05" className="!text-ink [&>span]:bg-ink [&>span]:text-teal">
              The full menu
            </SectionTag>
            <h2 id="menu-title" className="display mt-6 text-[18vw] lg:text-[10vw]">
              The <span className="text-teal-deep">menu.</span>
            </h2>
          </div>
          <p className="max-w-md text-ink/70">
            Every item and price from Chicago Street’s own ordering site — {menu.length} items across {categories.length} categories. Tap any dish for sizes and add-ons.
          </p>
        </div>
      </div>

      {/* Sticky controls */}
      <div className="sticky top-[64px] z-30 mt-10 border-y border-ink/10 bg-paper/90 backdrop-blur-xl md:top-[72px]">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3 px-5 py-3 md:flex-row md:items-center md:px-10">
          <label className="relative flex items-center md:w-72 md:shrink-0">
            <Search className="pointer-events-none absolute left-4 size-4 text-ink/50" />
            <span className="sr-only">Search the menu</span>
            <input
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                if (e.target.value) setFilter("all");
              }}
              placeholder="Search burgers, ranch, fries…"
              className="h-11 w-full rounded-full bg-ink/[0.06] pl-11 pr-4 text-sm outline-none ring-teal-deep placeholder:text-ink/45 focus:ring-2"
            />
          </label>
          <div role="tablist" aria-label="Menu categories" className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 md:mx-0 md:px-0">
            {[{ id: "all" as const, name: "All" }, ...categories].map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={filter === c.id}
                onClick={() => choose(c.id)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  filter === c.id ? "bg-ink text-teal" : "text-ink/70 hover:bg-ink/[0.06]"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div ref={listRef} className="mx-auto min-h-[50vh] max-w-[1500px] px-5 pb-24 pt-6 md:px-10 md:pb-32">
        <AnimatePresence mode="popLayout">
          {groups.length === 0 && (
            <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-24 text-center text-ink/60">
              Nothing matches “{q}”. Try “pizza”, “beef” or “fries”.
            </motion.p>
          )}
          {groups.map((g) => (
            <motion.div key={g.id} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-10">
              <div className="flex items-baseline justify-between border-b-2 border-ink pb-3">
                <h3 className="display text-4xl md:text-5xl">{g.name}</h3>
                <span className="sign text-ink/50">{g.items.length} items</span>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10 xl:grid-cols-3">
                {g.items.map((m) => (
                  <li key={m.id} className="min-w-0 border-b border-ink/10">
                    <button type="button" onClick={() => setOpen(m)} className="group flex w-full items-center gap-4 py-4 text-left">
                      <Thumb m={m} className="size-20 shrink-0 md:size-24" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-lg font-semibold leading-tight transition group-hover:text-teal-deep">{m.name}</span>
                        {optionSummary(m) && <span className="mt-1 block truncate text-sm text-ink/55">{optionSummary(m)}</span>}
                        <span className="mt-2 block font-semibold">{priceLabel(m)}</span>
                      </span>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full ring-1 ring-ink/20 transition group-hover:rotate-90 group-hover:bg-teal group-hover:ring-teal">
                        <Plus className="size-4" />
                        <span className="sr-only">View {m.name}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </AnimatePresence>

        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <p className="text-ink/60">Ready? Checkout happens on Chicago Street’s own ordering platform.</p>
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-paper transition hover:bg-teal hover:text-ink"
          >
            Start your order <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>

      <AnimatePresence>{open && <ItemModal key={open.id} m={open} onClose={closeItem} />}</AnimatePresence>
    </section>
  );
}
