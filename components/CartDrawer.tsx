"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Bike, Check, Minus, Plus, ShoppingBag, Store, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatRs } from "@/lib/menu";
import { useCart, type CartLine } from "@/lib/cart";
import { branches, site } from "@/lib/site";

type Step = "cart" | "checkout" | "done";
type Placed = { ref: string; lines: CartLine[]; subtotal: number; type: "delivery" | "pickup"; branch: string; name: string };

const field = "h-12 w-full rounded-2xl border-2 border-ink/10 bg-white px-4 text-sm outline-none transition focus:border-teal";

export default function CartDrawer() {
  const { lines, count, subtotal, setQty, remove, clear, open, setOpen, toast } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [type, setType] = useState<"delivery" | "pickup">("delivery");
  const [placed, setPlaced] = useState<Placed | null>(null);
  const [error, setError] = useState("");
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  const close = () => {
    setOpen(false);
    if (step === "done") setTimeout(() => setStep("cart"), 400);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const phone = String(f.get("phone") || "").replace(/[\s-]/g, "");
    if (!/^(\+92|0)3\d{9}$/.test(phone)) {
      setError("Enter a Pakistani mobile number, e.g. 0300 1234567.");
      return;
    }
    setError("");
    const ref = `CS-${Date.now().toString(36).slice(-5).toUpperCase()}`;
    setPlaced({ ref, lines, subtotal, type, branch: String(f.get("branch")), name: String(f.get("name")) });
    clear();
    setStep("done");
  };

  const title = step === "cart" ? "Your order" : step === "checkout" ? "Checkout" : "Order summary";

  return (
    <>
      {/* added-to-cart toast */}
      <AnimatePresence>
        {toast && !open && (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            className="fixed left-1/2 top-20 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-full bg-teal-dark px-5 py-3 text-sm font-semibold text-white shadow-xl"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <Check className="size-4 text-teal" /> {toast} · View cart
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[75]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" aria-label="Close cart" tabIndex={-1} onClick={close} className="absolute inset-0 bg-teal-dark/50 backdrop-blur-sm" />
            <motion.aside
              ref={panel}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label={title}
              className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white text-ink shadow-2xl outline-none"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <header className="flex items-center gap-3 border-b border-ink/10 px-5 py-4">
                {step === "checkout" && (
                  <button type="button" onClick={() => setStep("cart")} aria-label="Back to cart" className="grid size-10 place-items-center rounded-full bg-mist">
                    <ArrowLeft className="size-5" />
                  </button>
                )}
                <h2 className="display flex-1 text-2xl">{title}</h2>
                {step === "cart" && count > 0 && <span className="rounded-full bg-teal px-2.5 py-1 text-xs font-bold text-white">{count}</span>}
                <button type="button" onClick={close} aria-label="Close cart" className="grid size-10 place-items-center rounded-full bg-mist transition hover:bg-teal hover:text-white">
                  <X className="size-5" />
                </button>
              </header>

              {/* CART */}
              {step === "cart" && (
                <>
                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">
                    {lines.length === 0 ? (
                      <div className="grid h-full place-items-center py-16 text-center">
                        <div>
                          <span className="mx-auto grid size-20 place-items-center rounded-full bg-mist text-teal">
                            <ShoppingBag className="size-9" />
                          </span>
                          <p className="display mt-5 text-2xl">Your cart is empty</p>
                          <p className="mt-2 text-sm text-ink/60">Go deep — add something big.</p>
                          <a href="#menu" onClick={close} className="mt-6 inline-flex h-12 items-center rounded-full bg-teal px-6 text-sm font-bold text-white">
                            Browse the menu
                          </a>
                        </div>
                      </div>
                    ) : (
                      <ul className="divide-y divide-ink/10">
                        {lines.map((l) => (
                          <li key={l.key} className="flex gap-4 py-4">
                            <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-mist">
                              {l.image ? <Image src={l.image} alt="" fill sizes="80px" className="object-cover" /> : <span className="display grid size-full place-items-center text-xl text-teal">{l.name[0]}</span>}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <p className="font-bold leading-snug">{l.name}</p>
                                <button type="button" onClick={() => remove(l.key)} aria-label={`Remove ${l.name}`} className="shrink-0 text-ink/40 hover:text-ink">
                                  <Trash2 className="size-4" />
                                </button>
                              </div>
                              {l.choices.length > 0 && <p className="mt-0.5 text-xs text-ink/55">{l.choices.join(" · ")}</p>}
                              <div className="mt-2 flex items-center justify-between">
                                <div className="flex items-center rounded-full bg-mist">
                                  <button type="button" aria-label="Decrease" onClick={() => setQty(l.key, l.qty - 1)} className="grid size-8 place-items-center">
                                    <Minus className="size-3.5" />
                                  </button>
                                  <span className="w-6 text-center text-sm font-bold tabular-nums">{l.qty}</span>
                                  <button type="button" aria-label="Increase" onClick={() => setQty(l.key, l.qty + 1)} className="grid size-8 place-items-center">
                                    <Plus className="size-3.5" />
                                  </button>
                                </div>
                                <span className="font-bold tabular-nums">{formatRs(l.unit * l.qty)}</span>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {lines.length > 0 && (
                    <footer className="border-t border-ink/10 p-5" style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}>
                      <div className="flex justify-between text-sm">
                        <span className="text-ink/60">Subtotal</span>
                        <span className="display text-2xl">{formatRs(subtotal)}</span>
                      </div>
                      <p className="mt-1 text-xs text-ink/50">Delivery charges and taxes, if any, are confirmed by the restaurant.</p>
                      <button type="button" onClick={() => setStep("checkout")} className="mt-4 flex h-14 w-full items-center justify-center rounded-full bg-teal text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-teal-deep">
                        Checkout · {formatRs(subtotal)}
                      </button>
                    </footer>
                  )}
                </>
              )}

              {/* CHECKOUT */}
              {step === "checkout" && (
                <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
                  <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-5">
                    <div className="grid grid-cols-2 gap-2 rounded-full bg-mist p-1">
                      {(["delivery", "pickup"] as const).map((t) => (
                        <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={`flex h-11 items-center justify-center gap-2 rounded-full text-sm font-bold capitalize transition ${type === t ? "bg-white text-teal-dark shadow" : "text-ink/60"}`}>
                          {t === "delivery" ? <Bike className="size-4" /> : <Store className="size-4" />} {t}
                        </button>
                      ))}
                    </div>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-ink/55">Branch</span>
                      <select name="branch" className={field} defaultValue={branches[0].name}>
                        {branches.map((b) => (
                          <option key={b.name}>{b.name}</option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-ink/55">Full name</span>
                      <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-ink/55">Mobile number</span>
                      <input name="phone" required inputMode="tel" autoComplete="tel" className={field} placeholder="0300 1234567" />
                    </label>
                    {type === "delivery" && (
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-ink/55">Delivery address</span>
                        <textarea name="address" required rows={3} autoComplete="street-address" className={`${field} h-auto py-3`} placeholder="House, street, block, area" />
                      </label>
                    )}
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-ink/55">Notes (optional)</span>
                      <input name="notes" className={field} placeholder="Extra sauce, no onions…" />
                    </label>
                    <div className="rounded-2xl bg-mist p-4 text-sm">
                      <p className="font-bold">Payment</p>
                      <p className="mt-1 text-ink/65">{type === "delivery" ? "Cash on delivery" : "Pay at the counter"}</p>
                    </div>
                    {error && <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
                  </div>
                  <footer className="border-t border-ink/10 p-5" style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}>
                    <button type="submit" className="flex h-14 w-full items-center justify-between rounded-full bg-teal px-6 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-teal-deep">
                      <span>Place order</span>
                      <span className="tabular-nums">{formatRs(subtotal)}</span>
                    </button>
                    <p className="mt-3 text-center text-[11px] leading-relaxed text-ink/50">
                      Demo checkout for the website concept — orders aren’t sent to Chicago Street yet and no payment is taken.
                    </p>
                  </footer>
                </form>
              )}

              {/* DONE */}
              {step === "done" && placed && (
                <div className="min-h-0 flex-1 overflow-y-auto p-6 text-center">
                  <span className="mx-auto grid size-20 place-items-center rounded-full bg-teal text-white">
                    <Check className="size-10" />
                  </span>
                  <p className="display mt-5 text-3xl">Thanks, {placed.name.split(" ")[0]}!</p>
                  <p className="mt-2 text-sm text-ink/60">
                    Order <strong className="text-ink">{placed.ref}</strong> · {placed.type === "delivery" ? "Delivery" : "Pickup"} from {placed.branch}
                  </p>
                  <ul className="mt-6 divide-y divide-ink/10 rounded-2xl bg-mist px-4 text-left text-sm">
                    {placed.lines.map((l) => (
                      <li key={l.key} className="flex justify-between gap-3 py-3">
                        <span>
                          {l.qty}× {l.name}
                          {l.choices.length > 0 && <span className="block text-xs text-ink/50">{l.choices.join(" · ")}</span>}
                        </span>
                        <span className="font-semibold tabular-nums">{formatRs(l.unit * l.qty)}</span>
                      </li>
                    ))}
                    <li className="flex justify-between py-3 font-bold">
                      <span>Subtotal</span>
                      <span>{formatRs(placed.subtotal)}</span>
                    </li>
                  </ul>
                  <p className="mt-6 rounded-2xl border-2 border-dashed border-teal/40 p-4 text-xs leading-relaxed text-ink/60">
                    This is a demo of the ordering experience. In the live site, this step sends the order to Chicago Street’s kitchen. For now, call {branches[0].phone} — open daily, {site.hours}.
                  </p>
                  <button type="button" onClick={close} className="mt-6 h-12 w-full rounded-full bg-teal text-sm font-bold text-white">
                    Back to the menu
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
