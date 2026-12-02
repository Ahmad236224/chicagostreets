"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { site, flagship } from "@/lib/site";
import { Magnetic } from "./ui";

const links = [
  { href: "#top", label: "Home" },
  { href: "#signatures", label: "Signatures" },
  { href: "#menu", label: "Menu" },
  { href: "#location", label: "Our Location" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        data-top={!scrolled && !open}
        data-open={open}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled && !open ? "bg-ink/80 py-3 shadow-[0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-xl" : "py-5"
        }`}
      >
        <nav aria-label="Main" className="mx-auto flex max-w-[1500px] items-center justify-between px-5 md:px-10">
          <a href="#top" aria-label="Chicago Street — home" className="relative z-[60] block">
            <Image src="/images/logo.png" alt="Chicago Street" width={924} height={269} preload className="logo-teal h-9 w-auto transition-opacity duration-500 md:h-11" />
            <Image src="/images/logo-black.png" alt="" aria-hidden width={924} height={269} className="logo-ink absolute inset-0 h-9 w-auto opacity-0 transition-opacity duration-500 md:h-11" />
          </a>

          <ul className="hidden items-center gap-1 rounded-full bg-paper/[0.04] p-1 ring-1 ring-paper/10 backdrop-blur-md lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block rounded-full px-5 py-2.5 text-[0.8rem] font-medium uppercase tracking-[0.14em] text-paper/80 transition hover:bg-paper/10 hover:text-paper">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
            <Magnetic>
              <a
                href={site.orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-teal px-5 py-3 text-[0.8rem] font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-paper"
              >
                Order Now <ArrowUpRight className="size-4 transition group-hover:rotate-45" />
              </a>
            </Magnetic>
            </div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-[60] grid size-12 place-items-center rounded-full bg-paper/10 ring-1 ring-paper/15 backdrop-blur lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 top-0 h-0.5 w-5 bg-paper transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-0.5 w-5 bg-paper transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[55] flex flex-col overflow-hidden bg-teal text-ink lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="street-grid pointer-events-none absolute inset-0 opacity-60 mix-blend-multiply" />
            <ul className="relative mt-28 flex flex-1 flex-col justify-center gap-1 px-6">
              {links.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="display flex items-baseline gap-4 py-1 text-[17vw] leading-[0.95] sm:text-8xl"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="sign text-xs tracking-widest">0{i + 1}</span>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="relative grid grid-cols-2 gap-2 p-6 pb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
            >
              <a href={site.orderUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-ink py-4 text-sm font-bold uppercase tracking-widest text-paper">
                Order Now <ArrowUpRight className="size-4" />
              </a>
              <a href={`tel:${flagship.tel}`} className="flex items-center justify-center gap-2 rounded-full py-4 text-sm font-bold uppercase tracking-widest ring-2 ring-inset ring-ink">
                <Phone className="size-4" /> Call
              </a>
              <p className="sign col-span-2 mt-3 text-center text-ink/70">Open daily · {site.hours}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
