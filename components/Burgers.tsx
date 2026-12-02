"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Flame } from "lucide-react";
import { useState } from "react";
import { formatRs, menu, type MenuItem } from "@/lib/menu";
import { Cta, SectionTag } from "./ui";

const cutouts: Record<number, string> = {
  12147: "/images/cut/molten-lava.png",
  12148: "/images/cut/smoke-house.png",
  12151: "/images/cut/stuffed-chicken-burger.png",
  12152: "/images/cut/crunch-chicken-burger.png",
};

const burgers = menu.filter((m) => m.category === "burgers");

function details(b: MenuItem) {
  const out: string[] = [];
  if (b.description) out.push(b.description);
  const opt = b.options.find((g) => g.name === "Option");
  if (opt) out.push(opt.values.map((v) => (v.add ? `${v.label} +${formatRs(v.add)}` : v.label)).join(" or "));
  const add = b.options.find((g) => g.name === "Add ons");
  if (add) out.push(`Add ${add.values.map((v) => v.label.trim().toLowerCase()).join(", ")}`);
  return out;
}

function Poster({ b }: { b: MenuItem }) {
  const words = b.name.replace(/^The /, "").split(" ");
  return (
    <div className="relative grid size-full place-items-center">
      <div className="absolute aspect-square w-[80%] rounded-full bg-ink" />
      <div className="relative text-center text-teal">
        <Flame className="mx-auto size-10" />
        {words.map((w) => (
          <span key={w} className="display block text-[min(12vw,4.75rem)] leading-[0.85]">
            {w}
          </span>
        ))}
        <span className="sign mt-3 block text-paper/60">Photo coming soon</span>
      </div>
    </div>
  );
}

export default function Burgers() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (n: number) => {
    setDir(n > i ? 1 : -1);
    setI((n + burgers.length) % burgers.length);
  };
  const b = burgers[i];

  return (
    <section id="burgers" aria-labelledby="burgers-title" className="relative overflow-hidden bg-teal text-ink">
      <div className="street-grid absolute inset-0 opacity-50 mix-blend-multiply" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p
            key={b.id}
            className="display whitespace-nowrap text-center text-[24vw] text-ink/[0.08]"
            initial={{ x: `${dir * 30}%`, opacity: 0 }}
            animate={{ x: "0%", opacity: 1 }}
            exit={{ x: `${dir * -30}%`, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {b.name.replace(/^The /, "").split(" ")[0]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionTag n="04" className="[&>span]:bg-ink [&>span]:text-teal !text-ink">
              The burger collection
            </SectionTag>
            <h2 id="burgers-title" className="display mt-6 text-[16vw] md:text-[8vw]">
              Six ways to <br /> bite big.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="display text-3xl tabular-nums">
              {String(i + 1).padStart(2, "0")}
              <span className="text-ink/40">/{String(burgers.length).padStart(2, "0")}</span>
            </span>
            <button type="button" aria-label="Previous burger" onClick={() => go(i - 1)} className="grid size-14 place-items-center rounded-full ring-2 ring-inset ring-ink transition hover:bg-ink hover:text-teal">
              <ArrowLeft className="size-5" />
            </button>
            <button type="button" aria-label="Next burger" onClick={() => go(i + 1)} className="grid size-14 place-items-center rounded-full bg-ink text-teal transition hover:bg-paper hover:text-ink">
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.3fr_0.9fr]">
          <div className="order-2 lg:order-1" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={b.id} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.45 }}>
                <p className="sign">Burger {String(i + 1).padStart(2, "0")}</p>
                <h3 className="display mt-3 text-6xl md:text-7xl">{b.name}</h3>
                <ul className="mt-5 space-y-2 text-ink/80">
                  {details(b).map((d) => (
                    <li key={d} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" /> {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="relative order-1 mx-auto aspect-square w-full max-w-[640px] touch-pan-y lg:order-2"
            onPointerDown={(e) => (e.currentTarget.dataset.x = String(e.clientX))}
            onPointerUp={(e) => {
              const dx = e.clientX - Number(e.currentTarget.dataset.x ?? e.clientX);
              if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
            }}
          >
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.div
                key={b.id}
                className="absolute inset-0"
                initial={{ x: `${dir * 60}%`, rotate: dir * 25, scale: 0.7, opacity: 0 }}
                animate={{ x: 0, rotate: 0, scale: 1, opacity: 1 }}
                exit={{ x: `${dir * -60}%`, rotate: dir * -25, scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                {cutouts[b.id] ? (
                  <Image src={cutouts[b.id]} alt={b.name} fill sizes="(min-width:1024px) 640px, 90vw" quality={80} className="object-contain drop-shadow-[0_40px_40px_rgb(0_0_0/0.35)]" />
                ) : (
                  <Poster b={b} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="order-3 flex flex-col gap-6 lg:items-end lg:text-right">
            <AnimatePresence mode="wait">
              <motion.div key={b.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
                <p className="sign">Price</p>
                <p className="display text-7xl md:text-8xl">{formatRs(b.price)}</p>
              </motion.div>
            </AnimatePresence>
            <Cta href={b.url} variant="ink" icon={<ArrowUpRight className="size-4" />}>
              Order this burger
            </Cta>
          </div>
        </div>

        <div role="tablist" aria-label="Burgers" className="no-scrollbar -mx-5 mt-14 flex gap-2 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-6 md:px-0">
          {burgers.map((x, n) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={n === i}
              onClick={() => go(n)}
              className={`shrink-0 border-t-2 px-1 pt-3 text-left transition ${n === i ? "border-ink" : "border-ink/20 text-ink/50 hover:text-ink"}`}
            >
              <span className="sign block">0{n + 1}</span>
              <span className="display mt-1 block whitespace-nowrap text-xl">{x.name.replace("Chicago Special ", "")}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
