"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { byId, formatRs, menu } from "@/lib/menu";
import { RevealLines, Scribble } from "./ui";

const fries = menu.filter((m) => m.category === "fries");
const sauces = menu.filter((m) => m.category === "sauces");

export default function LoadedFries() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rot = useTransform(scrollYProgress, [0, 1], [-10, 8]);
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "-10%"]);
  const loaded = byId(12169);

  return (
    <section ref={ref} id="fries" aria-labelledby="fries-title" className="relative overflow-hidden bg-teal text-ink">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 px-5 pt-20 md:px-10 md:pt-28 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-white">05 — Fries, loaded</p>
          <h2 id="fries-title" className="display mt-3 text-[19vw] text-white lg:text-[9vw]">
            <RevealLines lines={["Loaded", "with", "flavour."]} />
          </h2>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[600px]">
          <motion.div style={{ rotate: rot, y }} className="absolute inset-0">
            <Image src="/images/cut/loaded-fries.png" alt={loaded.name} fill sizes="(min-width:1024px) 600px, 90vw" quality={80} className="object-contain drop-shadow-[0_34px_30px_rgb(0_60_62/0.4)]" />
          </motion.div>
          <div className="pointer-events-none absolute bottom-[6%] right-0 text-white">
            <Scribble flip className="ml-auto mr-[30%] w-12 rotate-180" />
            <p className="font-script -rotate-6 text-3xl">Loaded Fries</p>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-ink text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16">
          <ul className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {fries.map((f) => (
              <li key={f.id} className="bg-ink">
                <a href={f.url} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col justify-between gap-6 p-6 transition hover:bg-teal hover:text-ink">
                  <span className="display text-4xl">{f.name}</span>
                  <span className="flex items-center justify-between">
                    <span className="display text-2xl text-teal group-hover:text-ink">{formatRs(f.price)}</span>
                    <span className="grid size-10 place-items-center rounded-full ring-1 ring-white/30 transition group-hover:rotate-45 group-hover:ring-ink">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/60">
            <span className="font-script text-xl text-teal">dip it —</span>
            {sauces.map((s) => (
              <span key={s.id}>
                {s.name} <span className="text-white">{formatRs(s.price)}</span>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
