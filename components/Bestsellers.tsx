"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { byId, priceLabel } from "@/lib/menu";

type Card = {
  id: number;
  n: string;
  kicker: string;
  script?: string;
  img: string;
  cut?: boolean;
  tone: "teal" | "white" | "photo";
  className: string;
};

const cards: Card[] = [
  { id: 12153, n: "01", kicker: "Deep dish · the signature", script: "every slice, a pull", img: "/images/deep-dish-chicago-special.jpg", tone: "photo", className: "lg:col-span-7 lg:row-span-2 min-h-[520px] lg:min-h-[680px]" },
  { id: 12147, n: "02", kicker: "Burger · beef or chicken", img: "/images/cut/molten-lava.png", cut: true, tone: "teal", className: "lg:col-span-5 min-h-[330px]" },
  { id: 12169, n: "03", kicker: "Fries · loaded", img: "/images/cut/loaded-fries.png", cut: true, tone: "white", className: "lg:col-span-5 min-h-[330px]" },
  { id: 12146, n: "04", kicker: "Appetizer · pull apart", img: "/images/cheezy-sticks.jpg", tone: "photo", className: "lg:col-span-6 min-h-[360px]" },
  { id: 12163, n: "05", kicker: "Pasta · creamy", img: "/images/fettuccine-pasta.jpg", tone: "photo", className: "lg:col-span-6 min-h-[360px]" },
];

function BentoCard({ c, i }: { c: Card; i: number }) {
  const item = byId(c.id);
  const bg = c.tone === "teal" ? "bg-teal text-ink" : c.tone === "white" ? "bg-white text-ink" : "bg-ink text-white";
  const numCls = c.tone === "photo" ? "text-white/25" : "text-ink/15";
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-[28px] p-6 md:p-8 ${bg} ${c.className}`}
    >
      {c.cut ? (
        <div className="absolute -right-[6%] -top-[4%] bottom-[18%] w-[66%] transition duration-700 group-hover:-rotate-3 group-hover:scale-105">
          <Image src={c.img} alt={item.name} fill sizes="(min-width:1024px) 26vw, 70vw" quality={75} className="object-contain drop-shadow-[0_24px_24px_rgb(0_0_0/0.3)]" />
        </div>
      ) : (
        <>
          <Image src={c.img} alt={item.name} fill sizes="(min-width:1024px) 50vw, 100vw" quality={75} className="-z-10 object-cover transition duration-1000 group-hover:scale-105" />
          <span className="absolute inset-0 -z-10 bg-ink/25" aria-hidden />
        </>
      )}

      <span className={`display pointer-events-none absolute left-5 top-3 text-[7rem] leading-none md:text-[9rem] ${numCls}`} style={{ WebkitTextStroke: "2px currentColor", WebkitTextFillColor: "transparent" }} aria-hidden>
        {c.n}
      </span>
      {c.script && <p className="font-script absolute right-6 top-[38%] -rotate-6 text-2xl text-white md:text-3xl">{c.script}</p>}

      <div className="relative max-w-[70%]">
        <p className="text-[0.6rem] font-bold uppercase tracking-[0.25em] opacity-70">{c.kicker}</p>
        <h3 className="display mt-2 text-4xl md:text-5xl">{item.name}</h3>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="display text-2xl">{priceLabel(item)}</span>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] transition ${
              c.tone === "photo" ? "bg-teal text-ink hover:bg-white" : "bg-ink text-white hover:bg-white hover:text-ink"
            }`}
          >
            Order <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Bestsellers() {
  return (
    <section id="bestsellers" aria-labelledby="best-title" className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="relative">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-teal">04 — Our picks</p>
            <h2 id="best-title" className="display mt-3 text-[15vw] md:text-[7vw]">
              Five to <br />
              start with.
            </h2>
            <p className="font-script mt-3 rotate-[-4deg] whitespace-nowrap text-2xl text-teal md:absolute md:-right-4 md:top-6 md:mt-0 md:translate-x-full md:text-3xl">if you only try five</p>
          </div>
          <div className="max-w-xs">
            <p className="text-sm leading-relaxed text-white/65">A deep dish, a molten burger, a loaded tray and more. Pick one, or all five.</p>
            <a href="#menu" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 hover:text-teal">
              Browse the whole menu <ArrowRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {cards.map((c, i) => (
            <BentoCard key={c.id} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
