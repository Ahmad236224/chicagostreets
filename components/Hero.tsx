"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { byId, formatRs, hasPricedSizes, priceLabel } from "@/lib/menu";
import { Cta, RoundBadge } from "./ui";

type Slide = {
  id: number;
  short: string;
  cut: string;
  words: [string, string];
  bg: string;
  type: string;
  outline: 0 | 1 | 2;
  tilt: number;
  note: string;
  imgClass: string;
};

const slides: Slide[] = [
  {
    id: 12153,
    short: "Deep Dish",
    cut: "/images/cut/deep-dish-chicago-special.png",
    words: ["Go Deep.", "Eat Big."],
    bg: "#0a0a0a",
    type: "text-teal",
    outline: 2,
    tilt: 0,
    note: 'Small 5" · Medium 7" · Large 10"',
    imgClass: "h-[46vh] md:h-[68vh] lg:h-[86vh] md:translate-y-[6%]",
  },
  {
    id: 12147,
    short: "Molten Lava",
    cut: "/images/cut/molten-lava.png",
    words: ["Molten", "Lava."],
    bg: "#21bcc1",
    type: "text-ink",
    outline: 1,
    tilt: -3,
    note: "Beef or Chicken",
    imgClass: "h-[42vh] md:h-[62vh] lg:h-[80vh] md:translate-y-[4%]",
  },
  {
    id: 12169,
    short: "Loaded Fries",
    cut: "/images/cut/loaded-fries.png",
    words: ["Loaded", "& Loud."],
    bg: "#101010",
    type: "text-paper",
    outline: 1,
    tilt: 4,
    note: "Add a dip from Rs 59",
    imgClass: "h-[38vh] md:h-[56vh] lg:h-[74vh] md:translate-y-[2%]",
  },
];

const DURATION = 6500;

export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const touchX = useRef(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(i + 1), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, reduce, go]);

  const s = slides[i];
  const item = byId(s.id);
  const onTeal = s.bg === "#21bcc1";

  useEffect(() => {
    document.documentElement.dataset.hero = onTeal ? "teal" : "dark";
  }, [onTeal]);

  return (
    <section
      id="top"
      ref={ref}
      aria-roledescription="carousel"
      aria-label="Signature dishes"
      className="grain relative h-[100svh] min-h-[640px] overflow-hidden"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
      }}
    >
      <motion.div className="absolute inset-0" animate={{ backgroundColor: s.bg }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} />
      <div className={`street-grid absolute inset-0 transition-opacity duration-700 ${onTeal ? "opacity-40 mix-blend-multiply" : "opacity-100"}`} />
      <div
        className="pointer-events-none absolute left-1/2 top-[58%] size-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-700"
        style={{ background: onTeal ? "radial-gradient(closest-side, rgb(255 255 255 / .35), transparent)" : "radial-gradient(closest-side, rgb(33 188 193 / .28), transparent)" }}
      />

      <h1 className="sr-only">Chicago Street — Go deep. Eat big. Deep-dish pizza and burgers in DHA Phase 1, Lahore.</h1>

      {/* Oversized type BEHIND the food */}
      <motion.div style={{ y: textY }} className="absolute inset-x-0 top-[17%] z-10 md:top-[12%]" aria-hidden>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={i} className="flex flex-col items-center" style={{ rotate: s.tilt }}>
            {s.words.map((w, wi) => (
              <span key={wi} className="block overflow-hidden">
                <motion.span
                  className={`display block whitespace-nowrap text-[23vw] leading-[0.84] md:text-[16.5vw] ${s.type} ${s.outline === wi + 1 ? "outline-text" : ""}`}
                  initial={reduce ? { opacity: 0 } : { y: "100%" }}
                  animate={reduce ? { opacity: 1 } : { y: "0%" }}
                  exit={reduce ? { opacity: 0 } : { y: "-100%" }}
                  transition={{ duration: 0.85, delay: wi * 0.08, ease: [0.76, 0, 0.24, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Product */}
      <motion.div style={{ y: imgY }} className="pointer-events-none absolute inset-x-0 bottom-[31%] z-20 flex justify-center md:bottom-0">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={i}
            className={`relative aspect-[4/5] ${s.imgClass}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 120, scale: 0.86, rotate: -8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -60, scale: 1.08, rotate: 6 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="relative size-full"
              animate={reduce ? undefined : { y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src={s.cut}
                alt={item.name}
                fill
                preload={i === 0}
                sizes="(min-width: 768px) 70vh, 50vh"
                quality={80}
                className="object-contain drop-shadow-[0_40px_60px_rgb(0_0_0/0.55)]"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Price sticker in front of the product */}
      <div className="absolute right-[6%] top-[22%] z-30 hidden md:block">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ scale: 0, rotate: -40 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 40 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
          >
            <RoundBadge
              className={`size-36 ${onTeal ? "text-ink" : "text-teal"}`}
              text="CHICAGO STREET • LAHORE • DHA PHASE 1 • "
              center={
                <span className={`grid size-24 place-items-center rounded-full ${onTeal ? "bg-ink text-teal" : "bg-teal text-ink"}`}>
                  <span>
                    <span className="sign block text-[0.55rem]">{hasPricedSizes(item) ? "From" : "Only"}</span>
                    <span className="display block text-2xl">{formatRs(item.price)}</span>
                  </span>
                </span>
              }
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Copy + CTAs */}
      <div
        className="absolute inset-x-0 bottom-0 z-40 pb-8 pt-16 transition-[background] duration-700 md:pb-10 md:pt-24"
        style={{ background: onTeal ? "linear-gradient(to top, rgb(33 188 193 / .97) 35%, rgb(33 188 193 / .6) 70%, transparent)" : "linear-gradient(to top, rgb(0 0 0 / .88) 30%, rgb(0 0 0 / .45) 70%, transparent)" }}
      >
        <div className="mx-auto flex max-w-[1500px] flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between md:px-10">
          <div className="max-w-md">
            <p className={`text-base leading-relaxed transition-colors md:text-lg ${onTeal ? "text-ink" : "text-paper/85"}`}>
              Chicago-inspired deep-dish pizzas, indulgent burgers and bold flavours. Right here in Lahore.
            </p>
            <div className="mt-5 flex gap-2 md:mt-6 md:gap-3">
              <Cta href={item.url} variant={onTeal ? "ink" : "teal"} icon={<ArrowUpRight className="size-4" />}>
                Order Now
              </Cta>
              <Cta href="#menu" variant="ghost" className={onTeal ? "!text-ink !ring-ink/40" : ""} icon={<ArrowRight className="size-4" />}>
                Explore Menu
              </Cta>
            </div>
          </div>

          <div className="flex items-end gap-6">
            <div className="hidden min-w-56 text-right md:block">
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
                  <p className={`sign ${onTeal ? "text-ink" : "text-teal"}`}>0{i + 1} — {s.note}</p>
                  <p className={`display mt-2 text-3xl ${onTeal ? "text-ink" : ""}`}>{item.name}</p>
                  <p className={`mt-1 text-sm ${onTeal ? "text-ink/70" : "text-paper/70"}`}>{priceLabel(item)}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="hidden items-center gap-2 md:flex">
              <button type="button" onClick={() => go(i - 1)} aria-label="Previous dish" className={`grid size-12 place-items-center rounded-full ring-1 transition hover:bg-paper hover:text-ink ${onTeal ? "text-ink ring-ink/40" : "ring-paper/30"}`}>
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" onClick={() => go(i + 1)} aria-label="Next dish" className="grid size-12 place-items-center rounded-full bg-paper text-ink transition hover:bg-teal">
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-6 hidden max-w-[1500px] grid-cols-3 gap-3 px-5 md:grid md:px-10" role="tablist" aria-label="Choose a dish">
          {slides.map((sl, n) => (
            <button
              key={sl.id}
              type="button"
              role="tab"
              aria-selected={n === i}
              onClick={() => go(n)}
              className="group text-left"
            >
              <span className={`relative block h-[2px] overflow-hidden ${onTeal ? "bg-ink/20" : "bg-paper/20"}`}>
                {n === i && (
                  <motion.span
                    key={`${i}-${paused}`}
                    className={`absolute inset-y-0 left-0 ${onTeal ? "bg-ink" : "bg-teal"}`}
                    initial={{ width: reduce || paused ? "100%" : "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: reduce || paused ? 0 : DURATION / 1000, ease: "linear" }}
                  />
                )}
                {n < i && <span className="absolute inset-0 bg-paper/60" />}
              </span>
              <span className={`sign mt-3 block transition ${onTeal ? (n === i ? "text-ink" : "text-ink/50") : n === i ? "text-paper" : "text-paper/45 group-hover:text-paper/80"}`}>
                0{n + 1} {sl.short}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile dots */}
      <div className="absolute inset-x-0 bottom-[27%] z-30 flex justify-center gap-2 md:hidden">
        {slides.map((sl, n) => (
          <button key={sl.id} type="button" aria-label={`Show ${sl.short}`} onClick={() => go(n)} className="p-2">
            <span className={`block h-1.5 rounded-full transition-all ${n === i ? "w-7" : "w-1.5 opacity-40"} ${onTeal ? "bg-ink" : "bg-paper"}`} />
          </button>
        ))}
      </div>

      {/* Mobile slide label */}
      <div className="absolute inset-x-0 top-[13%] z-30 flex justify-center md:hidden">
        <p className="sign rounded-full bg-ink/70 px-4 py-2 text-teal backdrop-blur">
          0{i + 1}/03 · {s.short} · {priceLabel(item)}
        </p>
      </div>
    </section>
  );
}
