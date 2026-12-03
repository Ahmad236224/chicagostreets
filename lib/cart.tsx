"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { byId, type MenuItem } from "./menu";

export type CartLine = {
  key: string;
  id: number;
  name: string;
  image?: string;
  unit: number;
  choices: string[];
  qty: number;
};

type CartCtx = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (item: MenuItem, choices?: { label: string; add: number }[], qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  /** Open the product sheet (sizes / add-ons) for an item. */
  viewing: MenuItem | null;
  view: (id: number | null) => void;
  /** Short-lived confirmation after adding. */
  toast: string | null;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "cs-cart-v1";

/** Default choices: the first value of every required single-choice group (e.g. smallest size). */
export function defaultChoices(item: MenuItem) {
  return item.options.filter((g) => g.kind === "single" && !g.name.startsWith("Add on")).map((g) => g.values[0]);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<MenuItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate once from storage
      if (raw) setLines(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback<CartCtx["add"]>((item, choices = defaultChoices(item), qty = 1) => {
    const labels = choices.map((c) => c.label.trim());
    const key = `${item.id}|${labels.join("|")}`;
    const unit = item.price + choices.reduce((s, c) => s + c.add, 0);
    setLines((ls) => {
      const found = ls.find((l) => l.key === key);
      if (found) return ls.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
      return [...ls, { key, id: item.id, name: item.name, image: item.image ?? item.cutout, unit, choices: labels, qty }];
    });
    setToast(`${item.name} added`);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((ls) => (qty <= 0 ? ls.filter((l) => l.key !== key) : ls.map((l) => (l.key === key ? { ...l, qty } : l))));
  }, []);

  const remove = useCallback((key: string) => setLines((ls) => ls.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);
  const view = useCallback((id: number | null) => setViewing(id === null ? null : byId(id)), []);

  const value = useMemo<CartCtx>(() => {
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const subtotal = lines.reduce((s, l) => s + l.qty * l.unit, 0);
    return { lines, count, subtotal, add, setQty, remove, clear, open, setOpen, viewing, view, toast };
  }, [lines, add, setQty, remove, clear, open, viewing, view, toast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}
