"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { flagship, site } from "@/lib/site";

export default function MobileOrderBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 200;
      setShow(window.scrollY > window.innerHeight * 0.6 && !nearEnd);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full bg-ink/90 p-1.5 shadow-2xl ring-1 ring-paper/10 backdrop-blur-xl md:hidden"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
        >
          <a href={`tel:${flagship.tel}`} aria-label="Call Chicago Street" className="grid size-12 shrink-0 place-items-center rounded-full bg-paper/10 text-paper">
            <Phone className="size-5" />
          </a>
          <a
            href={site.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-teal text-sm font-bold uppercase tracking-[0.14em] text-ink"
          >
            Order Now <ArrowUpRight className="size-4" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
