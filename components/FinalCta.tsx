"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Navigation, Phone } from "lucide-react";
import { useRef } from "react";
import { site, flagship, directionsUrl } from "@/lib/site";
import { Cta } from "./ui";

export default function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rot = useTransform(scrollYProgress, [0, 1], [-14, 10]);
  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-15%"]);

  return (
    <section ref={ref} id="order" aria-labelledby="cta-title" className="grain relative overflow-hidden bg-teal text-ink">
      <div className="street-grid absolute inset-0 opacity-40 mix-blend-multiply" />
      <div className="relative mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-6 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1.2fr_1fr]">
        <div className="relative z-10">
          <p className="sign">Open daily · {site.hours}</p>
          <h2 id="cta-title" className="display mt-6 text-[20vw] leading-[0.82] lg:text-[11vw]">
            Craving <br />
            <span className="outline-text">something</span> <br />
            big?
          </h2>
          <div className="mt-10 flex flex-wrap gap-3">
            <Cta href={site.orderUrl} variant="ink" icon={<ArrowUpRight className="size-4" />}>
              Order Online
            </Cta>
            <Cta href={`tel:${flagship.tel}`} variant="paper" icon={<Phone className="size-4" />}>
              Call Chicago Street
            </Cta>
            <Cta href={directionsUrl(flagship)} variant="paper" icon={<Navigation className="size-4" />}>
              Get Directions
            </Cta>
          </div>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px]">
          <motion.div style={{ rotate: rot, y }} className="absolute inset-0">
            <div className="absolute inset-[6%] rounded-full bg-ink" />
            <Image
              src="/images/cut/deep-dish-chicago-special.png"
              alt="Chicago Special Deep Dish Pizza with a cheese pull"
              fill
              sizes="(min-width:1024px) 520px, 90vw"
              quality={80}
              className="object-contain drop-shadow-[0_40px_50px_rgb(0_0_0/0.45)]"
            />
          </motion.div>
        </div>
      </div>

      <div className="marquee overflow-hidden border-t-2 border-ink bg-ink py-4 text-teal">
        <div className="marquee-track flex w-max">
          {[0, 1].map((k) => (
            <div key={k} aria-hidden={k === 1} className="flex shrink-0">
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className="display px-8 text-3xl">
                  Go deep. Eat big. <span className="text-paper">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
