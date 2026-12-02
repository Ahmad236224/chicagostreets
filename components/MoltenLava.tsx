"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { byId, formatRs } from "@/lib/menu";
import { Cta, RevealLines, RoundBadge, SectionTag } from "./ui";

const burger = byId(12147);
const addOns = burger.options.find((g) => g.name === "Add ons")!.values;

const callouts = [
  { k: "Your call", v: "Beef or Chicken", pos: "lg:left-[4%] lg:top-[30%]", line: "right" },
  { k: `Add on · +${formatRs(addOns[0].add)}`, v: "Extra Cheese", pos: "lg:right-[4%] lg:top-[24%]", line: "left" },
  { k: `Add on · +${formatRs(addOns[1].add)}`, v: "Jalapeños", pos: "lg:left-[6%] lg:bottom-[22%]", line: "right" },
  { k: `Add on · +${formatRs(addOns[2].add)}`, v: "Side of Fries", pos: "lg:right-[6%] lg:bottom-[28%]", line: "left" },
] as const;

export default function MoltenLava() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const wordX = useTransform(scrollYProgress, [0, 1], ["12%", "-32%"]);
  const wordX2 = useTransform(scrollYProgress, [0, 1], ["-30%", "10%"]);
  const burgerY = useTransform(scrollYProgress, [0, 1], ["14%", "-10%"]);
  const burgerR = useTransform(scrollYProgress, [0, 1], [-6, 5]);
  const glowS = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1.15, 0.8]);

  return (
    <section ref={ref} id="molten-lava" aria-labelledby="melt-title" className="grain relative overflow-hidden bg-coal py-24 md:py-32">
      {/* Background type */}
      <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-4">
        <motion.span style={{ x: wordX }} className="display block whitespace-nowrap text-[30vw] leading-none text-teal/[0.09]">
          Melt melt melt
        </motion.span>
        <motion.span style={{ x: wordX2 }} className="display outline-text block whitespace-nowrap text-[30vw] leading-none text-teal/20">
          Lava lava lava
        </motion.span>
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionTag n="03">The Molten Lava Experience</SectionTag>
            <h2 id="melt-title" className="display mt-6 text-[19vw] md:text-[10vw]">
              <RevealLines lines={["Melt mode:", <span key="on" className="text-teal">On.</span>]} />
            </h2>
          </div>
          <p className="max-w-xs text-paper/70 md:text-right">
            The {burger.name} — the house signature burger. Built your way, beef or chicken, for {formatRs(burger.price)}.
          </p>
        </div>

        <div className="relative mt-6 grid place-items-center lg:mt-0 lg:min-h-[86vh]">
          <motion.div style={{ scale: glowS }} className="absolute size-[70vmin] rounded-full bg-teal/25 blur-[90px]" aria-hidden />
          <motion.div style={{ y: burgerY, rotate: burgerR }} className="relative aspect-[4/5] h-[62vh] lg:h-[80vh]">
            <Image
              src="/images/cut/molten-lava.png"
              alt={burger.name}
              fill
              sizes="(min-width:1024px) 64vh, 50vh"
              quality={80}
              className="object-contain drop-shadow-[0_50px_60px_rgb(0_0_0/0.7)]"
            />
          </motion.div>

          {/* Callouts */}
          <ul className="mt-8 grid w-full grid-cols-2 gap-3 lg:mt-0 lg:contents">
            {callouts.map((c, n) => (
              <motion.li
                key={c.v}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ delay: 0.15 * n, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`relative border-l-2 border-teal bg-ink/70 p-4 backdrop-blur lg:absolute lg:flex lg:items-center lg:gap-4 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-0 ${c.pos} ${
                  c.line === "left" ? "lg:flex-row-reverse lg:text-right" : ""
                }`}
              >
                <span>
                  <span className="sign block text-teal">{c.k}</span>
                  <span className="display mt-1 block text-xl leading-none sm:text-2xl lg:text-4xl">{c.v}</span>
                </span>
                <span aria-hidden className="hidden items-center lg:flex">
                  <span className="h-px w-24 bg-paper/40" />
                  <span className="size-3 rounded-full bg-teal ring-4 ring-teal/25" />
                </span>
              </motion.li>
            ))}
          </ul>

          <div className="absolute bottom-[4%] left-1/2 hidden -translate-x-1/2 lg:block">
            <Cta href={burger.url} icon={<ArrowUpRight className="size-4" />}>
              Order the Molten Lava
            </Cta>
          </div>

          <div className="absolute right-0 top-0 hidden md:block lg:right-[18%] lg:top-[6%]">
            <RoundBadge
              className="size-32 text-paper"
              text="HOUSE SIGNATURE • MOLTEN LAVA • "
              center={<span className="display grid size-20 place-items-center rounded-full bg-teal text-xl text-ink">{formatRs(burger.price)}</span>}
            />
          </div>
        </div>

        <div className="mt-8 flex justify-center lg:hidden">
          <Cta href={burger.url} icon={<ArrowUpRight className="size-4" />}>
            Order the Molten Lava
          </Cta>
        </div>
      </div>
    </section>
  );
}
