"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Plus, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { formatRs, menu, priceLabel, type MenuItem } from "@/lib/menu";
import { useCart } from "@/lib/cart";

const burgers = menu.filter((m) => m.category === "burgers");

const short = (b: MenuItem) => b.name.replace(/^The /, "").replace("Chicago Special ", "").replace(" Chicken Burger", "").replace(" Burger", "");

/** Per-burger scale so every cut-out reads at the same visual size. */
const scale: Record<number, number> = { 12147: 1, 12148: 1.02, 12149: 1.02, 12150: 1.08, 12151: 1.18, 12152: 1.16 };

export default function Burgers() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const { add, view } = useCart();
  const go = (n: number) => {
    setDir(n > i || (i === burgers.length - 1 && n === 0) ? 1 : -1);
    setI((n + burgers.length) % burgers.length);
  };
  const b = burgers[i];
  const opt = b.options.find((g) => g.name === "Option");

  return (
    <section id="burgers" aria-labelledby="burgers-title" className="relative overflow-hidden bg-teal text-white">
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-8 w-full text-white md:h-12">
        <path fill="currentColor" d="M0 0h1440v22c-120 20-240 30-360 18S840 2 720 6 480 44 360 42 120 14 0 22z" />
      </svg>

      <div className="relative mx-auto max-w-[1440px] px-5 pb-12 pt-20 md:px-10 md:pt-28">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.28em] text-teal-dark">The burger collection</p>
            <h2 id="burgers-title" className="display mt-3 text-[13vw] md:text-[5.6vw]">
              Six burgers. <span className="font-script text-teal-dark">One street.</span>
            </h2>
          </div>
          <p className="display hidden text-6xl tabular-nums md:block">
            {String(i + 1).padStart(2, "0")}
            <span className="text-teal-dark/40">/{String(burgers.length).padStart(2, "0")}</span>
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.9fr_1.4fr]">
          {/* Details */}
          <div className="order-2 lg:order-1" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={b.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.4 }}>
                <h3 className="display text-5xl md:text-6xl">{b.name}</h3>
                {b.description && <p className="mt-4 max-w-md text-base leading-relaxed text-teal-dark">{b.description}</p>}
                {opt && (
                  <p className="mt-4 flex flex-wrap gap-2">
                    {opt.values.map((v) => (
                      <span key={v.label} className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                        {v.label}
                        {v.add ? ` +${formatRs(v.add)}` : ""}
                      </span>
                    ))}
                  </p>
                )}
                <div className="mt-6 grid grid-cols-2 items-center gap-2 sm:mt-7 sm:flex sm:flex-wrap sm:gap-3">
                  <span className="display col-span-2 text-4xl sm:mr-2">{priceLabel(b)}</span>
                  <button type="button" onClick={() => add(b)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-teal-dark transition hover:bg-teal-dark hover:text-white">
                    <Plus className="size-4" /> Add to cart
                  </button>
                  <button type="button" onClick={() => view(b.id)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold ring-2 ring-inset ring-white/50 transition hover:bg-white/15">
                    <SlidersHorizontal className="size-4" /> Customise
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Stage */}
          <div
            className="relative order-1 h-[86vw] max-h-[620px] touch-pan-y sm:h-[62vw] lg:order-2 lg:h-[600px]"
            onPointerDown={(e) => (e.currentTarget.dataset.x = String(e.clientX))}
            onPointerUp={(e) => {
              const dx = e.clientX - Number(e.currentTarget.dataset.x ?? e.clientX);
              if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
            }}
          >
            <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[88%] max-w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/15" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[2%] flex justify-center overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={b.id}
                  className="display block whitespace-nowrap text-[24vw] leading-none text-white/25 lg:text-[13vw]"
                  initial={reduce ? { opacity: 0 } : { x: `${dir * 25}%`, opacity: 0 }}
                  animate={{ x: "0%", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { x: `${dir * -25}%`, opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  {short(b)}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="absolute inset-0">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={b.id}
                  className="absolute inset-0"
                  initial={reduce ? { opacity: 0 } : { x: `${dir * 50}%`, rotate: dir * 16, scale: 0.7, opacity: 0 }}
                  animate={{ x: 0, rotate: 0, scale: scale[b.id] ?? 1, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { x: `${dir * -50}%`, rotate: dir * -16, scale: 0.7, opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image src={b.cutout!} alt={b.name} fill sizes="(min-width:1024px) 620px, 90vw" quality={80} className="object-contain drop-shadow-[0_34px_30px_rgb(11_79_82/0.45)]" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="absolute bottom-2 right-0 flex gap-2">
              <button type="button" aria-label="Previous burger" onClick={() => go(i - 1)} className="grid size-12 place-items-center rounded-full bg-white/20 transition hover:bg-white hover:text-teal-dark">
                <ArrowLeft className="size-5" />
              </button>
              <button type="button" aria-label="Next burger" onClick={() => go(i + 1)} className="grid size-12 place-items-center rounded-full bg-white text-teal-dark transition hover:bg-teal-dark hover:text-white">
                <ArrowRight className="size-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Rail */}
        <div role="tablist" aria-label="Burgers" className="no-scrollbar -mx-5 mt-8 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 pb-1 md:scroll-px-10 md:-mx-10 md:px-10 xl:mx-0 xl:grid xl:grid-cols-6 xl:px-0">
          {burgers.map((x, n) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={n === i}
              onClick={() => go(n)}
              className={`flex shrink-0 snap-start items-center gap-3 rounded-2xl p-2 pr-4 text-left transition ${n === i ? "bg-white text-teal-dark shadow-lg" : "bg-white/10 hover:bg-white/20"}`}
            >
              <span className="relative size-12 shrink-0">
                <Image src={x.cutout!} alt="" fill sizes="48px" className="object-contain" />
              </span>
              <span>
                <span className="block whitespace-nowrap text-sm font-bold leading-tight">{short(x)}</span>
                <span className={`block text-xs ${n === i ? "text-teal-deep" : "text-white/80"}`}>{formatRs(x.price)}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
