"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { branches, site } from "@/lib/site";
import { RevealLines, SectionTag } from "./ui";

type Tile = { src: string; alt: string; caption: string; className: string; speed: number; pos?: string };

const tiles: Tile[] = [
  { src: "/images/pizza-spicy-bbq.jpg", alt: "Spicy Barbeque Pizza slice lifted with a long cheese pull", caption: "Spicy Barbeque Pizza", className: "col-span-12 md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto", speed: -40, pos: "50% 35%" },
  { src: "/images/interior.jpg", alt: "Chicago Street dining room with turquoise booths and hanging lights", caption: "The dining room · DHA Phase 1", className: "col-span-12 md:col-span-5 aspect-[4/3]", speed: 30, pos: "50% 12%" },
  { src: "/images/cheezy-sticks.jpg", alt: "Cheezy Sticks pulled apart with a long cheese stretch", caption: "Cheezy Sticks", className: "col-span-6 md:col-span-5 aspect-[4/5] md:aspect-[4/3]", speed: 50, pos: "50% 25%" },
  { src: "/images/banner-deep-dish.jpg", alt: "Close-up of a Chicago Street deep dish slice", caption: "Deep dish, up close", className: "col-span-6 md:col-span-8 aspect-[4/5] md:aspect-[16/9]", speed: -20, pos: "82% 50%" },
  { src: "/images/fettuccine-pasta.jpg", alt: "Fettuccine Pasta lifted with a fork", caption: "Fettuccine Pasta", className: "col-span-12 md:col-span-4 aspect-[4/5] md:aspect-auto", speed: 40, pos: "50% 30%" },
];

function ParallaxTile({ t, progress, i }: { t: Tile; progress: MotionValue<number>; i: number }) {
  const y = useTransform(progress, [0, 1], [t.speed, -t.speed]);
  return (
    <motion.figure
      className={`group relative overflow-hidden ${t.className}`}
      initial={{ clipPath: "inset(18% 0% 18% 0%)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.1, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div style={{ y }} className="absolute -inset-y-16 inset-x-0">
        <Image
          src={t.src}
          alt={t.alt}
          fill
          sizes="(min-width:768px) 50vw, 100vw"
          quality={70}
          className="object-cover transition duration-[1.2s] ease-out group-hover:scale-105"
          style={{ objectPosition: t.pos ?? "50% 50%" }}
        />
      </motion.div>
      <figcaption className="sign absolute bottom-3 left-3 bg-ink/80 px-2 py-1 text-paper backdrop-blur">{t.caption}</figcaption>
    </motion.figure>
  );
}

export default function Atmosphere() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const stats = [
    { k: String(branches.length), v: "Branches across Lahore" },
    { k: "2 AM", v: "Open late, every day" },
    { k: `${site.google.rating}★`, v: `${site.google.count} Google reviews · DHA 1` },
  ];

  return (
    <section ref={ref} id="atmosphere" aria-labelledby="atmo-title" className="relative overflow-hidden bg-coal py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionTag n="06">Chicago Street atmosphere</SectionTag>
        <h2 id="atmo-title" className="display mt-6 text-[14vw] md:text-[8.4vw]">
          <RevealLines lines={["A little Chicago.", <span key="l" className="text-teal">A lot of Lahore.</span>]} />
        </h2>

        <div className="mt-14 grid auto-rows-[minmax(0,auto)] grid-cols-12 gap-3 md:mt-20 md:grid-rows-[repeat(3,minmax(280px,auto))] md:gap-4">
          {tiles.map((t, i) => (
            <ParallaxTile key={t.src} t={t} i={i} progress={scrollYProgress} />
          ))}
        </div>

        <dl className="mt-16 grid grid-cols-1 gap-px bg-paper/10 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.v} className="bg-coal py-8 md:px-8">
              <dt className="sign text-paper/55">{s.v}</dt>
              <dd className="display mt-2 text-7xl text-teal">{s.k}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
