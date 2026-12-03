"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { reviews, site } from "@/lib/site";

export default function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const r = reviews[i];
  const go = (n: number) => setI((n + reviews.length) % reviews.length);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(i + 1), 7000);
    return () => clearTimeout(t);
  });

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="relative overflow-hidden bg-teal py-24 text-white md:py-32"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
    >
      <span aria-hidden className="display pointer-events-none absolute -left-2 top-10 text-[34vw] leading-[0.6] text-white/20">
        “
      </span>
      <div className="relative mx-auto grid max-w-[1500px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-[0.8fr_2fr]">
        <div>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.28em] text-teal-dark">What Lahore says</p>
          <h2 id="reviews-title" className="display mt-6 text-6xl md:text-7xl">
            Word on <br /> the street.
          </h2>
          <a href={site.google.url} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex items-center gap-4">
            <span className="display text-6xl text-white">{site.google.rating}</span>
            <span>
              <span className="flex text-white" aria-hidden>
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className={`size-4 ${s < Math.round(site.google.rating) ? "fill-current" : ""}`} />
                ))}
              </span>
              <span className="mt-1 flex items-center gap-1 text-sm text-white/85 group-hover:text-white">
                {site.google.count} Google reviews · DHA Phase 1 <ArrowUpRight className="size-3.5" />
              </span>
            </span>
          </a>
        </div>

        <div aria-roledescription="carousel" aria-label="Customer reviews">
          <div className="relative min-h-[300px] md:min-h-[260px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
                <div className="flex text-white" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, s) => (
                    <Star key={s} className="size-5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-6 text-[1.6rem] font-medium leading-snug tracking-tight sm:text-3xl md:text-[2.75rem] md:leading-tight">“{r.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="display grid size-12 place-items-center rounded-full bg-white text-xl text-teal-dark">{r.name[0]}</span>
                  <span>
                    <span className="block font-semibold">{r.name}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-dark">
                      {r.meta} · {r.when}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
            <div className="flex gap-2">
              {reviews.map((_, n) => (
                <button key={n} type="button" onClick={() => go(n)} aria-label={`Show review ${n + 1}`} aria-current={n === i} className="py-3">
                  <span className={`block h-1 transition-all duration-500 ${n === i ? "w-12 bg-white" : "w-6 bg-white/25"}`} />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(i - 1)} aria-label="Previous review" className="grid size-12 place-items-center rounded-full ring-1 ring-white/25 transition hover:bg-white hover:text-ink">
                <ArrowLeft className="size-5" />
              </button>
              <button type="button" onClick={() => go(i + 1)} aria-label="Next review" className="grid size-12 place-items-center rounded-full bg-white text-teal-dark transition hover:bg-teal-dark hover:text-white">
                <ArrowRight className="size-5" />
              </button>
            </div>
          </div>
          <p className="mt-4 text-xs text-white/75">Excerpts from public Google reviews of the DHA Phase 1 branch.</p>
        </div>
      </div>
    </section>
  );
}
