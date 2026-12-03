"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { byId, priceLabel } from "@/lib/menu";
import { useCart } from "@/lib/cart";

type Card = { id: number; n: string; kicker: string; note?: string; img: string; tone: "teal" | "white" | "photo"; contain?: boolean; className: string };

const cards: Card[] = [
  { id: 12153, n: "01", kicker: "The signature", note: "pull it long", img: "/images/deep-dish-chicago-special.jpg", tone: "photo", className: "md:col-span-2 lg:col-span-7 lg:row-span-2 min-h-[440px] md:min-h-[480px] lg:min-h-[700px]" },
  { id: 12147, n: "02", kicker: "Beef or chicken", img: "/images/cut/molten-lava-sq.png", tone: "teal", contain: true, className: "lg:col-span-5 min-h-[340px]" },
  { id: 12169, n: "03", kicker: "Fries, loaded", img: "/images/cut/loaded-fries-plate.png", tone: "white", contain: true, className: "lg:col-span-5 min-h-[340px]" },
  { id: 12146, n: "04", kicker: "Pull apart", img: "/images/cheezy-sticks.jpg", tone: "photo", className: "lg:col-span-6 min-h-[340px] lg:min-h-[380px]" },
  { id: 12163, n: "05", kicker: "Creamy & cheesy", img: "/images/fettuccine-pasta.jpg", tone: "photo", className: "lg:col-span-6 min-h-[340px] lg:min-h-[380px]" },
];

function BentoCard({ c, i }: { c: Card; i: number }) {
  const item = byId(c.id);
  const { view } = useCart();
  const photo = c.tone === "photo";
  const bg = c.tone === "teal" ? "bg-teal text-white" : c.tone === "white" ? "bg-white text-teal-dark" : "bg-teal-dark text-white";
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-[32px] p-6 md:p-8 ${bg} ${c.className}`}
    >
      {c.contain ? (
        <div className="absolute -right-[4%] -top-[6%] bottom-[22%] w-[62%] transition duration-700 group-hover:-rotate-6 group-hover:scale-105">
          <Image src={c.img} alt={item.name} fill sizes="(min-width:1024px) 26vw, 70vw" quality={75} className="object-contain drop-shadow-[0_24px_24px_rgb(11_79_82/0.3)]" />
        </div>
      ) : (
        <>
          <Image src={c.img} alt={item.name} fill sizes="(min-width:1024px) 50vw, 100vw" quality={75} className="-z-10 object-cover transition duration-1000 group-hover:scale-105" />
        </>
      )}

      <span className={`display absolute left-6 top-5 text-2xl md:left-8 ${photo ? "text-white/80" : c.tone === "teal" ? "text-white/70" : "text-teal"}`}>{c.n}</span>
      {c.note && <p className="font-script absolute right-6 top-[40%] -rotate-6 text-3xl text-white md:text-4xl">{c.note}</p>}

      <div className="relative max-w-[78%]">
        <p className={`text-[0.68rem] font-bold uppercase tracking-[0.22em] ${photo ? "text-teal" : c.tone === "teal" ? "text-teal-dark" : "text-teal-deep"}`}>{c.kicker}</p>
        <h3 className="display mt-2 text-3xl md:text-[2.6rem]">{item.name}</h3>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-lg font-bold">{priceLabel(item)}</span>
          <button
            type="button"
            onClick={() => view(item.id)}
            className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-bold uppercase tracking-[0.1em] transition ${
              c.tone === "white" ? "bg-teal text-white hover:bg-teal-dark" : "bg-white text-teal-dark hover:bg-teal-dark hover:text-white"
            }`}
          >
            <Plus className="size-3.5" /> Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Bestsellers() {
  return (
    <section id="picks" aria-labelledby="best-title" className="relative bg-mist py-20 text-teal-dark md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.28em] text-teal-deep">Signatures</p>
            <h2 id="best-title" className="display mt-3 text-[14vw] md:text-[6.4vw]">
              Five to <span className="font-script text-teal">start with.</span>
            </h2>
          </div>
          <div className="max-w-xs">
            <p className="text-sm leading-relaxed text-teal-dark/75">A deep dish, a molten burger, a loaded tray and more. If you only try five, try these.</p>
            <a href="#menu" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-deep underline underline-offset-4">
              Browse the whole menu <ArrowRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {cards.map((c, i) => (
            <BentoCard key={c.id} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
