"use client";

import { AnimatePresence, motion } from "motion/react";
import { Phone, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useEffect, useState } from "react";
import { flagship } from "@/lib/site";
import { formatRs } from "@/lib/menu";
import { useCart } from "@/lib/cart";

export default function MobileOrderBar() {
  const [show, setShow] = useState(false);
  const { count, subtotal, setOpen } = useCart();

  useEffect(() => {
    const on = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 160;
      setShow(window.scrollY > window.innerHeight * 0.5 && !nearEnd);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <AnimatePresence>
      {(show || count > 0) && (
        <motion.div
          className="fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full bg-white/95 p-1.5 shadow-[0_10px_40px_-8px_rgb(11_79_82/0.45)] ring-1 ring-teal-dark/10 backdrop-blur-xl md:hidden"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
        >
          <a href={`tel:${flagship.tel}`} aria-label="Call Chicago Street" className="grid size-12 shrink-0 place-items-center rounded-full bg-mist text-teal-dark">
            <Phone className="size-5" />
          </a>
          <a href="#menu" className="flex h-12 shrink-0 items-center gap-2 rounded-full bg-mist px-4 text-sm font-bold text-teal-dark">
            <UtensilsCrossed className="size-4" /> Menu
          </a>
          <button type="button" onClick={() => setOpen(true)} className="flex h-12 flex-1 items-center justify-between gap-2 rounded-full bg-teal px-4 text-sm font-bold text-white">
            <span className="flex items-center gap-2">
              <ShoppingBag className="size-4" /> {count > 0 ? `${count} in cart` : "Cart"}
            </span>
            {count > 0 && <span className="tabular-nums">{formatRs(subtotal)}</span>}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
