"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Flame } from "lucide-react";
import { useEffect, useState } from "react";
import { formatRs, menu, priceLabel, type MenuItem } from "@/lib/menu";
import { Scribble } from "./ui";

const cutouts: Record<number, string> = {
  12147: "/images/cut/molten-lava.png",
  12148: "/images/cut/smoke-house.png",
  12151: "/images/cut/stuffed-chicken-burger.png",
  12152: "/images/cut/crunch-chicken-burger.png",
};

const burgers = menu.filter((m) => m.category === "burgers");

/** Short factual line built from the platform's own options. */
function line(b: MenuItem) {
  const parts: string[] = [];
  if (b.description) parts.push(b.description + ".");
  const opt = b.options.find((g) => g.name === "Option");
  if (opt) parts.push(opt.values.map((v) => (v.add ? `${v.label} (+${formatRs(v.add)})` : v.label)).join(" or ") + ".");
  const add = b.options.find((g) => g.name === "Add ons");
  if (add) parts.push(`Add ${add.values.map((v) => v.label.trim().toLowerCase()).join(", ")}.`);
  return parts.join(" ");
}

const giant = (b: MenuItem) =>
  b.name
    .replace(/^The /, "")
    .replace("Chicago Special ", "")
    .replace(" Chicken Burger", "")
    .replace(" Burger", "");

function NoPhoto({ b, small = false }: { b: MenuItem; small?: boolean }) {
  return (
    <div className={`grid size-full place-items-center ${small ? "" : "p-[12%]"}`}>
      <div className="grid aspect-square w-full place-items-center rounded-full bg-ink text-teal">
        <span className="text-center">
          <Flame className={small ? "mx-auto size-5" : "mx-auto size-12"} />
          {!small && (
            <>
              <span className="display mt-2 block text-5xl text-white lg:text-6xl">{giant(b)}</span>
              <span className="mt-2 block text-xs font-bold uppercase tracking-[0.2em] text-white/60">Photo coming soon</span>
            </>
          )}
        </span>
      </div>
    </div>
  );
}

export default function Burgers() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const go = (n: number) => {
    setDir(n > i || (i === burgers.length - 1 && n === 0) ? 1 : -1);
    setI((n + burgers.length) % burgers.length);
  };
  const b = burgers[i];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.getElementById("burgers");
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight / 2 || r.bottom < window.innerHeight / 2) return;
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section id="burgers" aria-labelledby="burgers-title" className="relative overflow-hidden bg-teal text-ink">
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-8 w-full text-white md:h-12">
        <path fill="currentColor" d="M0 0h1440v22c-120 20-240 30-360 18S840 2 720 6 480 44 360 42 120 14 0 22z" />
      </svg>

      <div className="relative mx-auto max-w-[1440px] px-5 pb-10 pt-20 md:px-10 md:pt-24">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-white">02 — The burger collection</p>
            <h2 id="burgers-title" className="display mt-3 text-[13vw] text-white md:text-[5vw]">
              Six burgers. <br />
              One street.
            </h2>
          </div>
          <div className="text-right">
            <p className="display text-5xl tabular-nums text-white md:text-7xl">
              {String(i + 1).padStart(2, "0")}
              <span className="text-ink/30">/{String(burgers.length).padStart(2, "0")}</span>
            </p>
            <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.2em]">Beef · Chicken</p>
          </div>
        </div>

        {/* Stage */}
        <div
          className="relative mt-2 h-[78vw] max-h-[600px] touch-pan-y md:h-[56vw] lg:h-[560px]"
          onPointerDown={(e) => (e.currentTarget.dataset.x = String(e.clientX))}
          onPointerUp={(e) => {
            const dx = e.clientX - Number(e.currentTarget.dataset.x ?? e.clientX);
            if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
          }}
        >
          {/* giant name behind */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[6%] flex justify-center overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={b.id}
                className="display block whitespace-nowrap text-[16vw] leading-[0.85] text-white lg:text-[15vw]"
                initial={reduce ? { opacity: 0 } : { x: `${dir * 25}%`, opacity: 0 }}
                animate={{ x: "0%", opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { x: `${dir * -25}%`, opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {giant(b)}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* burger */}
          <div className="absolute bottom-0 left-1/2 aspect-square h-[88%] -translate-x-1/2">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={b.id}
                className="absolute inset-0"
                initial={reduce ? { opacity: 0 } : { x: `${dir * 50}%`, rotate: dir * 18, scale: 0.75, opacity: 0 }}
                animate={{ x: 0, rotate: 0, scale: 1, opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { x: `${dir * -50}%`, rotate: dir * -18, scale: 0.75, opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                {cutouts[b.id] ? (
                  <Image src={cutouts[b.id]} alt={b.name} fill sizes="(min-width:1024px) 620px, 80vw" quality={80} className="object-contain drop-shadow-[0_34px_30px_rgb(0_60_62/0.4)]" />
                ) : (
                  <NoPhoto b={b} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* details — bottom left */}
          <div className="absolute bottom-[4%] left-0 z-10 hidden max-w-xs lg:block" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={b.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }}>
                <h3 className="display text-5xl text-white">{b.name}</h3>
                <p className="mt-2 text-sm text-ink/75">{line(b)}</p>
                <div className="mt-5 flex items-center gap-4">
                  <span className="display text-3xl">{priceLabel(b)}</span>
                  <a href={b.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] transition hover:bg-ink hover:text-white">
                    Order this <ArrowUpRight className="size-4" />
                  </a>
                </div>
                <a href="#menu" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
                  See the full menu <ArrowRight className="size-4" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="pointer-events-none absolute bottom-[22%] right-0 hidden text-white lg:block">
            <p className="font-script rotate-[-6deg] text-3xl">start here</p>
            <Scribble className="ml-[30%] w-12" />
          </div>
        </div>

        {/* mobile details */}
        <div className="mt-4 lg:hidden" aria-live="polite">
          <h3 className="display text-4xl text-white">{b.name}</h3>
          <p className="mt-2 text-sm text-ink/75">{line(b)}</p>
          <div className="mt-4 flex items-center gap-4">
            <span className="display text-3xl">{priceLabel(b)}</span>
            <a href={b.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.12em]">
              Order this <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        {/* rail */}
        <div className="mt-8 flex items-center gap-4 border-t border-ink/15 pt-4">
          <div role="tablist" aria-label="Burgers" className="no-scrollbar -mx-5 flex flex-1 gap-2 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-6 md:px-0">
            {burgers.map((x, n) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={n === i}
                onClick={() => go(n)}
                className={`relative flex shrink-0 items-center gap-3 py-2 pr-3 text-left transition ${n === i ? "" : "opacity-55 hover:opacity-100"}`}
              >
                {n === i && <motion.span layoutId="burger-rail" className="absolute -top-[17px] left-0 right-0 h-[3px] bg-white" />}
                <span className="relative size-12 shrink-0">
                  {cutouts[x.id] ? <Image src={cutouts[x.id]} alt="" fill sizes="48px" className="object-contain" /> : <NoPhoto b={x} small />}
                </span>
                <span>
                  <span className="block text-[10px] font-bold">0{n + 1}</span>
                  <span className="display block whitespace-nowrap text-base leading-none text-white">{giant(x)}</span>
                  <span className="block text-[11px] text-ink/70">{formatRs(x.price)}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="hidden shrink-0 gap-2 md:flex">
            <button type="button" aria-label="Previous burger" onClick={() => go(i - 1)} className="grid size-11 place-items-center rounded-full ring-2 ring-inset ring-white text-white transition hover:bg-white hover:text-ink">
              <ArrowLeft className="size-5" />
            </button>
            <button type="button" aria-label="Next burger" onClick={() => go(i + 1)} className="grid size-11 place-items-center rounded-full bg-white text-ink transition hover:bg-ink hover:text-white">
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
