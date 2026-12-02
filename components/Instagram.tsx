"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { InstagramIcon, SectionTag } from "./ui";

const posts = [
  { src: "/images/deep-dish-peri-peri.jpg", alt: "Peri Peri Deep Dish Pizza" },
  { src: "/images/smoke-house.jpg", alt: "Smoke House burger" },
  { src: "/images/loaded-fries.jpg", alt: "Loaded Fries" },
  { src: "/images/interior.jpg", alt: "Chicago Street interior" },
  { src: "/images/chicken-crispers.jpg", alt: "Chicken Crispers with fries" },
  { src: "/images/chicago-special-sandwich.jpg", alt: "Chicago Special Sandwich" },
  { src: "/images/pizza-cheese-lover.jpg", alt: "Cheese Lover Pizza" },
  { src: "/images/chicken-crunch-wrap.jpg", alt: "Chicago Chicken Crunch Wrap" },
];

export default function Instagram() {
  return (
    <section id="instagram" aria-labelledby="ig-title" className="relative bg-coal py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionTag n="08">On the gram</SectionTag>
            <h2 id="ig-title" className="display mt-6 text-[13vw] md:text-[7vw]">
              Follow the <span className="text-teal">cheese pull.</span>
            </h2>
          </div>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 self-start rounded-full bg-paper px-6 py-4 font-semibold text-ink transition hover:bg-teal md:self-auto"
          >
            <InstagramIcon /> {site.instagramHandle}
            <ArrowUpRight className="size-4 transition group-hover:rotate-45" />
          </a>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
          {posts.map((p, i) => (
            <motion.li
              key={p.src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={i % 4 === 1 || i % 4 === 3 ? "md:translate-y-10" : ""}
            >
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="group relative block aspect-square overflow-hidden" aria-label={`${p.alt} — see more on Instagram`}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width:768px) 25vw, 50vw" quality={70} className="object-cover transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 grid place-items-center bg-teal/0 text-ink opacity-0 transition duration-500 group-hover:bg-teal/85 group-hover:opacity-100">
                  <span className="flex flex-col items-center gap-2">
                    <InstagramIcon className="size-8" />
                    <span className="sign">View on Instagram</span>
                  </span>
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
        <p className="mt-16 text-center text-sm text-paper/45 md:mt-20">Photography from Chicago Street. Follow {site.instagramHandle} for the latest drops.</p>
      </div>
    </section>
  );
}
