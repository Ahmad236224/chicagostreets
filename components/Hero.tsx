"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { byId, formatRs, hasPricedSizes } from "@/lib/menu";
import { Cta, Scribble, Stamp } from "./ui";
import { useCart } from "@/lib/cart";

type Slide = {
  id: number;
  short: string;
  word: string;
  notes: [[string, string], [string, string]];
  lift: number;
};

const slides: Slide[] = [
  { id: 12153, short: "Deep Dish", word: "Deep", notes: [["Chicago-style", "deep dish"], ["Pull it", "long"]], lift: 0 },
  { id: 12147, short: "Molten Lava", word: "Melt", notes: [["The Chicago", "Special"], ["Beef or", "chicken"]], lift: 9 },
  { id: 12169, short: "Loaded Fries", word: "Load", notes: [["Loaded", "& loud"], ["Add a dip", "from Rs 59"]], lift: 16 },
];

const DURATION = 6500;

/** Deep dish with the slice pulled out of the pie — the slice layer stretches from the pie line. */
function PizzaPull({ reduce }: { reduce: boolean | null }) {
  const src = "/images/cut/deep-dish-chicago-special.png";
  const sizes = "(min-width:1024px) 44vw, 80vw";
  return (
    <div className="relative size-full">
      <Image
        src={src}
        alt="Chicago Special Deep Dish Pizza with a slice pulled out and long strands of cheese"
        fill
        preload
        sizes={sizes}
        quality={80}
        className="object-contain"
        style={{ clipPath: "polygon(0 0, 55.5% 0, 55.5% 62%, 100% 62%, 100% 100%, 0 100%)" }}
      />
      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: "50% 62.4%", clipPath: "polygon(54.5% 0, 100% 0, 100% 63.2%, 54.5% 63.2%)" }}
        initial={reduce ? false : { scaleY: 0.82 }}
        animate={reduce ? undefined : { scaleY: [0.82, 1.06, 1.0, 1.06] }}
        transition={{ duration: 3.6, times: [0, 0.45, 0.72, 1], ease: "easeInOut", repeat: Infinity, repeatType: "mirror", delay: 0.5 }}
      >
        <Image src={src} alt="" aria-hidden fill sizes={sizes} quality={80} className="object-contain" />
      </motion.div>
    </div>
  );
}

function Product({ slide, reduce }: { slide: Slide; reduce: boolean | null }) {
  if (slide.id === 12153) return <PizzaPull reduce={reduce} />;
  if (slide.id === 12169)
    return (
      <div className="absolute inset-[6%] top-auto aspect-square">
        <motion.div className="relative size-full" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}>
          <Image src="/images/cut/loaded-fries-plate.png" alt={byId(slide.id).name} fill sizes="(min-width:1024px) 40vw, 76vw" quality={80} className="object-contain" />
        </motion.div>
        <span className="pointer-events-none absolute inset-[-3%] rounded-full border-2 border-dashed border-white/50" aria-hidden />
      </div>
    );
  return <Image src="/images/cut/molten-lava.png" alt={byId(slide.id).name} fill sizes="(min-width:1024px) 44vw, 80vw" quality={80} className="object-contain" />;
}

export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const touchX = useRef(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(i + 1), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, reduce, go]);

  const s = slides[i];
  const item = byId(s.id);
  const { view } = useCart();

  return (
    <section
      id="top"
      ref={ref}
      aria-roledescription="carousel"
      aria-label="Signature dishes"
      className="relative overflow-hidden bg-teal text-teal-dark"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
      }}
    >
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1600px] flex-col px-5 pb-16 pt-24 sm:pt-28 md:px-10 lg:block lg:h-[100svh] lg:min-h-[700px] lg:pb-0 lg:pt-0">
        {/* Copy */}
        <div className="contents lg:absolute lg:left-10 lg:top-[19%] lg:z-30 lg:block lg:w-[40%] xl:left-14">
          <p className="relative z-30 order-1 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-teal-dark sm:text-[0.7rem] sm:tracking-[0.28em]">Deep dish · Big bites · DHA Phase 1</p>
          <h1 className="display relative z-30 order-2 mt-3 text-[17vw] text-white sm:text-[12vw] lg:mt-4 lg:text-[clamp(5rem,8.4vw,9.5rem)]">
            <span className="block">Go deep.</span>
            <span className="block">Eat big.</span>
            <span className="sr-only"> Chicago Street — deep-dish pizza and burgers in DHA Phase 1, Lahore.</span>
          </h1>
          <p className="relative z-30 order-4 mt-2 max-w-md text-[15px] font-medium leading-relaxed text-teal-dark sm:text-base lg:mt-5 lg:max-w-sm lg:text-lg">
            Chicago-inspired deep-dish pizzas, indulgent burgers and bold flavours. Right here in Lahore.
          </p>
          <div className="relative z-30 order-5 mt-5 grid grid-cols-2 gap-2 sm:flex sm:gap-3 lg:mt-7 [&>*]:min-w-0 [&_a]:w-full [&_a]:justify-center [&>button]:justify-center sm:[&_a]:w-auto">
            <button
              type="button"
              onClick={() => view(item.id)}
              className="group inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-teal-dark px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-white hover:text-teal-dark sm:px-6 sm:text-sm"
            >
              <span className="sm:hidden">Order now</span>
              <span className="hidden sm:inline">Order {s.short}</span>
              <ArrowUpRight className="size-4 transition group-hover:rotate-45" />
            </button>
            <Cta href="#menu" variant="white" icon={<ArrowRight className="size-4" />}>
              Explore Menu
            </Cta>
          </div>
        </div>

        {/* Stage */}
        <div className="relative order-3 -mx-5 mt-1 h-[84vw] max-h-[560px] sm:h-[54vw] lg:absolute lg:inset-0 lg:order-none lg:mx-0 lg:mt-0 lg:h-auto lg:max-h-none">
          <motion.div style={{ y: wordY }} aria-hidden className="pointer-events-none absolute inset-x-0 top-[2%] flex justify-center lg:left-[36%] lg:top-[6%]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={s.word}
                className="display block text-[44vw] leading-[0.8] text-white/[0.16] lg:text-[29vw]"
                initial={reduce ? { opacity: 0 } : { y: "40%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { y: "-30%", opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                {s.word}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.div
            style={{ y: stageY }}
            className="absolute bottom-0 left-1/2 z-20 aspect-[4/5] h-[100%] -translate-x-1/2 lg:bottom-[-12%] lg:left-auto lg:right-[5%] lg:h-[86%] lg:translate-x-0"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={s.id}
                className="absolute inset-0"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 140, scale: 0.8, rotate: -6 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: 80, scale: 0.86, rotate: 6 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ filter: "drop-shadow(0 30px 26px rgb(0 70 72 / 0.35))", top: `-${s.lift}%`, bottom: `${s.lift}%` }}
              >
                <Product slide={s} reduce={reduce} />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Handwritten callouts */}
          <div className="pointer-events-none absolute left-[5%] top-[3%] z-30 text-white lg:left-[43%] lg:top-[22%]">
            <AnimatePresence mode="wait">
              <motion.div key={`a${i}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, delay: 0.3 }}>
                <p className="font-script -rotate-12 text-[clamp(1.15rem,1.9vw,2rem)] leading-[1.05]">
                  {s.notes[0][0]}
                  <br />
                  {s.notes[0][1]}
                </p>
                <Scribble className="ml-[34%] mt-1 w-12 lg:w-16" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="pointer-events-none absolute right-[4%] top-[3%] z-30 text-white lg:right-[2%] lg:top-[30%]">
            <AnimatePresence mode="wait">
              <motion.div key={`b${i}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, delay: 0.45 }}>
                <p className="font-script rotate-6 text-right text-[clamp(1.15rem,1.9vw,2rem)] leading-[1.05]">
                  {s.notes[1][0]}
                  <br />
                  {s.notes[1][1]}
                </p>
                <Scribble flip className="ml-auto mr-[30%] mt-1 w-12 lg:w-16" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute bottom-[10%] right-3 z-30 lg:bottom-auto lg:left-[38%] lg:right-auto lg:top-[62%]">
            <Stamp
              className="size-24 lg:size-32"
              text="CHICAGO STREET ✦ DEEP DISH ✦ LAHORE ✦ "
              center={
                <span className="leading-none">
                  <span className="block text-[0.55rem] font-bold uppercase tracking-widest">{hasPricedSizes(item) ? "From" : "Only"}</span>
                  <span className="display block text-xl lg:text-2xl">{formatRs(item.price)}</span>
                </span>
              }
            />
          </div>
        </div>

        {/* Controls */}
        <div className="relative z-30 order-6 mt-6 flex items-center justify-between gap-6 lg:absolute lg:bottom-[13%] lg:left-10 lg:mt-0 lg:w-[33%] xl:left-14">
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-3">
              <span className="display text-2xl">0{i + 1}</span>
              <span className="text-sm text-teal-dark/60">/ 0{slides.length}</span>
              <AnimatePresence mode="wait">
                <motion.span key={i} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} className="truncate text-sm font-semibold">
                  {item.name}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {slides.map((sl, n) => (
                <button key={sl.id} type="button" onClick={() => go(n)} aria-label={`Show ${sl.short}`} aria-current={n === i} className="py-2">
                  <span className="relative block h-[3px] overflow-hidden rounded-full bg-teal-dark/15">
                    {n === i && (
                      <motion.span
                        key={`${i}-${paused}`}
                        className="absolute inset-y-0 left-0 bg-teal-dark"
                        initial={{ width: reduce || paused ? "100%" : "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: reduce || paused ? 0 : DURATION / 1000, ease: "linear" }}
                      />
                    )}
                    {n < i && <span className="absolute inset-0 bg-teal-dark/50" />}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => go(i - 1)} aria-label="Previous dish" className="grid size-12 place-items-center rounded-full bg-white text-teal-dark transition hover:bg-teal-dark hover:text-white">
              <ArrowLeft className="size-5" />
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Next dish" className="grid size-12 place-items-center rounded-full bg-teal-dark text-white transition hover:bg-white hover:text-teal-dark">
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px z-40 h-10 w-full text-white md:h-16">
        <path fill="currentColor" d="M0 48c120-30 240-40 360-22s240 50 360 40 240-56 360-58 240 34 360 40v32H0z" />
      </svg>
    </section>
  );
}
