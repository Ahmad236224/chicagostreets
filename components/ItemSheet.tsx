"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { categories, formatRs, priceLabel, type MenuItem } from "@/lib/menu";
import { useCart } from "@/lib/cart";

function Sheet({ m, onClose }: { m: MenuItem; onClose: () => void }) {
  const { add, setOpen } = useCart();
  const [single, setSingle] = useState<Record<string, number>>(() =>
    Object.fromEntries(m.options.filter((g) => g.kind === "single" && !g.name.startsWith("Add on")).map((g) => [g.name, 0])),
  );
  const [multi, setMulti] = useState<Record<string, boolean>>({});
  const [qty, setQty] = useState(1);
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

  const chosen = m.options.flatMap((g) =>
    g.kind === "single"
      ? single[g.name] !== undefined && single[g.name] >= 0
        ? [g.values[single[g.name]]]
        : []
      : g.values.filter((v) => multi[`${g.name}:${v.label}`]),
  );
  const unit = m.price + chosen.reduce((s, v) => s + v.add, 0);
  const cat = categories.find((c) => c.id === m.category)!;

  return (
    <motion.div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button type="button" aria-label="Close" tabIndex={-1} onClick={onClose} className="absolute inset-0 bg-teal-dark/60 backdrop-blur-sm" />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[28px] bg-white text-ink shadow-2xl md:grid md:grid-cols-2 md:rounded-[28px]"
        initial={{ y: 80 }}
        animate={{ y: 0 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative h-40 shrink-0 bg-mist sm:h-52 md:h-auto">
          {m.image ? (
            <Image src={m.image} alt={m.name} fill sizes="(min-width:768px) 450px, 100vw" quality={80} className="object-cover" />
          ) : (
            <div className="grid size-full place-items-center bg-teal p-8 text-center">
              <span className="display text-5xl text-white">{m.name}</span>
            </div>
          )}
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-teal-dark">{cat.name}</span>
          <span className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-white/80 md:hidden" aria-hidden />
        </div>

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-4 p-6 pb-2 md:p-8 md:pb-2">
            <div>
              <h3 id="sheet-title" className="display text-3xl md:text-4xl">{m.name}</h3>
              <p className="mt-1 font-bold text-teal-deep">{priceLabel(m)}</p>
              {m.description && <p className="mt-3 text-sm leading-relaxed text-ink/70">{m.description}</p>}
            </div>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-ink transition hover:bg-teal hover:text-white">
              <X className="size-5" />
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain p-6 md:p-8">
            {m.options.map((g) => (
              <fieldset key={g.name}>
                <legend className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-ink/55">
                  {g.name.replace("Add on — sauce", "Add a dip")} {g.kind === "multi" || g.name.startsWith("Add on") ? <span className="font-medium normal-case tracking-normal">· optional</span> : ""}
                </legend>
                <div className="grid grid-cols-2 gap-2">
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
                        className={`flex min-h-12 items-center justify-between gap-2 rounded-2xl border-2 px-4 py-2.5 text-left text-sm font-semibold transition ${
                          on ? "border-teal bg-teal/10 text-teal-dark" : "border-ink/10 hover:border-teal/50"
                        }`}
                      >
                        <span>{v.label.trim()}</span>
                        {v.add > 0 && <span className="shrink-0 text-xs text-ink/55">+{formatRs(v.add)}</span>}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="border-t border-ink/10 bg-white p-4 md:p-6" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-full bg-mist p-1">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-10 place-items-center rounded-full transition hover:bg-white">
                  <Minus className="size-4" />
                </button>
                <span className="w-8 text-center font-bold tabular-nums" aria-live="polite">{qty}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="grid size-10 place-items-center rounded-full transition hover:bg-white">
                  <Plus className="size-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  add(m, chosen, qty);
                  onClose();
                  setOpen(true);
                }}
                className="flex h-12 flex-1 items-center justify-between gap-3 rounded-full bg-teal px-5 text-sm font-bold text-white transition hover:bg-teal-deep"
              >
                <span className="flex items-center gap-2">
                  <ShoppingBag className="size-4" /> Add to cart
                </span>
                <span className="tabular-nums">{formatRs(unit * qty)}</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ItemSheet() {
  const { viewing, view } = useCart();
  return <AnimatePresence>{viewing && <Sheet key={viewing.id} m={viewing} onClose={() => view(null)} />}</AnimatePresence>;
}
