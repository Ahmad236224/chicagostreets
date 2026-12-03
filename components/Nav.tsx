"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Phone, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { flagship, site } from "@/lib/site";
import { useCart } from "@/lib/cart";
import { categories } from "@/lib/menu";

const links = [
  { href: "#top", label: "Home" },
  { href: "#picks", label: "Signatures" },
  { href: "#menu", label: "Menu" },
  { href: "#location", label: "Our Location" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, setOpen: openCart } = useCart();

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

  const solid = scrolled && !open;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "bg-white/95 py-2.5 shadow-[0_1px_0_rgb(11_79_82/0.08)] backdrop-blur-xl" : "py-4 md:py-5"}`}>
        <nav aria-label="Main" className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
          <a href="#top" aria-label="Chicago Street — home" className="relative z-[60] block">
            <Image src="/images/logo-white.png" alt="Chicago Street" width={924} height={269} preload className={`h-9 w-auto transition-opacity duration-300 md:h-11 ${solid ? "opacity-0" : "opacity-100"}`} />
            <Image src="/images/logo.png" alt="" aria-hidden width={924} height={269} className={`absolute inset-0 h-9 w-auto transition-opacity duration-300 md:h-11 ${solid ? "opacity-100" : "opacity-0"}`} />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative block rounded-full px-4 py-2 text-[0.92rem] font-semibold transition ${solid ? "text-ink hover:bg-mist hover:text-teal-deep" : "text-white hover:bg-white/15"}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#menu"
              className={`hidden h-11 items-center gap-2 rounded-full px-5 text-sm font-bold transition sm:inline-flex ${solid ? "bg-teal text-white hover:bg-teal-deep" : "bg-white text-teal-dark hover:bg-teal-dark hover:text-white"}`}
            >
              Order Now <ArrowRight className="size-4" />
            </a>
            <button
              type="button"
              onClick={() => openCart(true)}
              aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
              className={`relative z-[60] grid size-11 place-items-center rounded-full transition ${solid || open ? "bg-mist text-teal-dark hover:bg-teal hover:text-white" : "bg-white/20 text-white hover:bg-white hover:text-teal-dark"}`}
            >
              <ShoppingBag className="size-5" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-teal-dark px-1 text-[11px] font-bold leading-5 text-white ring-2 ring-white"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`relative z-[60] grid size-11 place-items-center rounded-full transition lg:hidden ${solid || open ? "bg-teal-dark text-white" : "bg-white text-teal-dark"}`}
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-0.5 w-5 rounded bg-current transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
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
            aria-label="Site menu"
            className="fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-white text-ink lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="mt-24 px-6">
              {links.map((l, i) => (
                <li key={l.href} className="overflow-hidden border-b border-ink/10">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="display flex items-center justify-between py-3 text-5xl"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {l.label}
                    <ArrowRight className="size-6 text-teal" />
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div className="px-6 pt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink/50">Jump to the menu</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {categories.map((c) => (
                  <a key={c.id} href={`#cat-${c.id}`} onClick={() => setOpen(false)} className="rounded-full bg-mist px-4 py-2.5 text-sm font-semibold text-teal-dark">
                    {c.name}
                  </a>
                ))}
              </div>
            </motion.div>
            <motion.div className="mt-auto grid grid-cols-2 gap-2 p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <a href="#menu" onClick={() => setOpen(false)} className="flex h-14 items-center justify-center gap-2 rounded-full bg-teal text-sm font-bold text-white">
                Order Now <ArrowRight className="size-4" />
              </a>
              <a href={`tel:${flagship.tel}`} className="flex h-14 items-center justify-center gap-2 rounded-full bg-teal-dark text-sm font-bold text-white">
                <Phone className="size-4" /> Call
              </a>
              <p className="col-span-2 mt-2 text-center text-sm text-ink/55">Open daily · {site.hours}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
