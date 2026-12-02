"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { byId, formatRs, sizeGroup } from "@/lib/menu";
import { Cta } from "./ui";

const flavours = [
  { id: 12153, short: "Chicago Special", img: "/images/deep-dish-chicago-special.jpg", word: "Special" },
  { id: 12154, short: "Spicy Barbeque", img: "/images/deep-dish-spicy-bbq.jpg", word: "Smoky" },
  { id: 12155, short: "Ranch", img: "/images/deep-dish-ranch.jpg", word: "Ranch" },
  { id: 12156, short: "Peri Peri", img: "/images/deep-dish-peri-peri.jpg", word: "Fiery" },
  { id: 12179, short: "Half & Half", img: "", word: "Both" },
];

function FlavourImage({ index }: { index: number }) {
  const f = flavours[index];
  const item = byId(f.id);
  if (!f.img) {
    // Half & Half: two real flavours split down the middle — exactly what you order.
    return (
      <div className="relative size-full">
        <div className="absolute inset-y-0 left-0 w-[56%] overflow-hidden" style={{ clipPath: "polygon(0 0, 100% 0, 82% 100%, 0 100%)" }}>
          <Image src="/images/deep-dish-chicago-special.jpg" alt="" fill sizes="(min-width:1024px) 25vw, 50vw" quality={80} className="object-cover" style={{ objectPosition: "48% 50%" }} />
        </div>
        <div className="absolute inset-y-0 right-0 w-[56%] overflow-hidden" style={{ clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0 100%)" }}>
          <Image src="/images/deep-dish-peri-peri.jpg" alt="" fill sizes="(min-width:1024px) 25vw, 50vw" quality={80} className="object-cover" style={{ objectPosition: "56% 50%" }} />
        </div>
        <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <line x1="54" y1="0" x2="46" y2="100" stroke="#21bcc1" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="sr-only">{item.name}: choose any two of Chicago Special, Spicy Barbeque, Ranch and Peri Peri</span>
      </div>
    );
  }
  return <Image src={f.img} alt={item.name} fill sizes="(min-width:1024px) 45vw, 90vw" quality={80} className="object-cover" />;
}

export default function DeepDish() {
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      trigger.current = ScrollTrigger.create({
        trigger: pin.current,
        start: "top top",
        end: () => `+=${window.innerHeight * 3.2}`,
        pin: pin.current,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          setActive(Math.min(flavours.length - 1, Math.floor(self.progress * flavours.length)));
          if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
        },
      });
      return () => {
        trigger.current?.kill();
        trigger.current = null;
      };
    });
    return () => mm.revert();
  }, []);

  const select = (n: number) => {
    const st = trigger.current;
    if (st) {
      window.scrollTo({ top: st.start + ((n + 0.5) / flavours.length) * (st.end - st.start), behavior: "smooth" });
    } else {
      setActive(n);
    }
  };

  const f = flavours[active];
  const item = byId(f.id);
  const sizes = sizeGroup(item);

  return (
    <section id="signatures" ref={section} aria-labelledby="deep-title" className="relative bg-ink text-white">
      <div className="bg-white text-ink">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-8 px-5 pb-14 pt-20 md:px-10 lg:grid-cols-[1.5fr_0.6fr] lg:pb-16 lg:pt-24">
          <div>
            <p className="font-script text-2xl text-teal md:text-4xl">baked tall, pulled long</p>
            <h2 className="display mt-1 text-[16vw] text-ink lg:text-[8.6vw]">
              Deep dish <br />
              <span className="text-teal">pizza.</span>
            </h2>
          </div>
          <div className="lg:pb-6">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-teal">Small 5″ · Medium 7″ · Large 10″</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/70">Chicago Street’s signature. Four flavours plus Half & Half — scroll to meet them.</p>
            <p className="mt-4 flex items-baseline gap-3 border-t border-ink/15 pt-4">
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ink/50">From</span>
              <span className="display text-4xl text-teal">Rs 649</span>
            </p>
          </div>
        </div>
      </div>
      <div ref={pin} className="relative overflow-hidden lg:h-screen">

        {/* Giant flavour word in the background */}
        <div className="pointer-events-none absolute inset-0 hidden items-center justify-center lg:flex" aria-hidden>
          <AnimatePresence mode="popLayout">
            <motion.span
              key={f.word}
              className="display outline-text whitespace-nowrap text-[26vw] text-paper/10"
              initial={{ opacity: 0, x: 120 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -120 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {f.word}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="relative mx-auto grid h-full max-w-[1500px] grid-cols-1 gap-10 px-5 py-24 md:px-10 lg:grid-cols-[1fr_1.05fr_0.8fr] lg:items-center lg:gap-8 lg:pb-12 lg:pt-28">
          {/* Headline + flavour selector */}
          <div className="lg:self-center">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-teal">03 — The Deep Dish Experience</p>
            <h2 id="deep-title" className="display mt-6 text-[17vw] lg:text-[6.4vw]">
              Not your <br />
              <span className="text-teal">average</span> <br />
              slice.
            </h2>
            <p className="mt-6 max-w-sm text-paper/70">
              Baked deep, stacked high, pulled long. Four flavours plus Half & Half — the signatures come in 5, 7 and 10 inch.
            </p>

            <div role="tablist" aria-label="Deep dish flavours" className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
              {flavours.map((fl, n) => (
                <button
                  key={fl.id}
                  type="button"
                  role="tab"
                  aria-selected={n === active}
                  onClick={() => select(n)}
                  className={`group flex shrink-0 items-center gap-4 rounded-full px-5 py-3 text-left transition lg:rounded-none lg:border-b lg:border-paper/10 lg:px-0 lg:py-3 ${
                    n === active ? "bg-teal text-ink lg:bg-transparent lg:text-teal" : "bg-paper/5 text-paper/60 hover:text-paper lg:bg-transparent"
                  }`}
                >
                  <span className="sign hidden lg:inline">0{n + 1}</span>
                  <span className="display text-xl lg:text-3xl">{fl.short}</span>
                  <span className={`ml-auto hidden h-px bg-teal transition-all duration-500 lg:block ${n === active ? "w-16" : "w-0"}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Product image */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[560px] lg:h-[74vh] lg:w-auto">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={active}
                className="photo-fade absolute inset-0"
                initial={{ opacity: 0, scale: 1.12, rotate: 3, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.94, filter: "blur(6px)" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <FlavourImage index={active} />
              </motion.div>
            </AnimatePresence>
            <div className="sign absolute right-0 top-0 z-10 hidden translate-x-full rotate-90 origin-top-left whitespace-nowrap pl-3 text-paper/50 lg:block">
              Deep dish {String(active + 1).padStart(2, "0")}/05
            </div>
          </div>

          {/* Details */}
          <div className="lg:self-end lg:pb-10">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45 }}>
                <p className="sign text-teal">Flavour 0{active + 1}</p>
                <h3 className="display mt-3 text-5xl lg:text-[3.4vw]">{item.name}</h3>
                {f.id === 12179 && <p className="mt-3 text-sm text-paper/70">Pick two: Chicago Special, Spicy Barbeque, Ranch or Peri Peri.</p>}
              </motion.div>
            </AnimatePresence>
            <dl className="mt-6 divide-y divide-paper/10 border-y border-paper/10">
              {(sizes?.values ?? [{ label: "Two flavours, one pie", add: 0 }]).map((v) => (
                <div key={v.label} className="flex items-baseline justify-between py-3">
                  <dt className="sign text-paper/60">{v.label.replace('"', "″")}</dt>
                  <dd className="display text-2xl">{formatRs(item.price + v.add)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-paper/45">Prices from Chicago Street’s ordering site.</p>
            <div className="mt-6">
              <Cta href={item.url} icon={<ArrowUpRight className="size-4" />}>
                Order {f.short}
              </Cta>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 hidden h-1 bg-paper/10 lg:block">
          <span ref={bar} className="block h-full origin-left scale-x-0 bg-teal" />
        </div>
      </div>
    </section>
  );
}
