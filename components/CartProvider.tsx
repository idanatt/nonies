"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { PRODUCTS, PRICE, FREE_SHIP_OVER } from "@/lib/products";

type Line = { id: number; qty: number };

type CartCtx = {
  count: number;
  lines: (Line & (typeof PRODUCTS)[number] & { lineTotal: number })[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  add: (id: number) => void;
  inc: (id: number) => void;
  dec: (id: number) => void;
  remove: (id: number) => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  // ponytail: seeded with the design's default bag
  const [cart, setCart] = useState<Line[]>([
    { id: 0, qty: 1 },
    { id: 3, qty: 1 },
  ]);

  const add = (id: number) =>
    setCart((c) =>
      c.find((x) => x.id === id)
        ? c.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x))
        : [...c, { id, qty: 1 }]
    );
  const inc = (id: number) =>
    setCart((c) => c.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x)));
  const dec = (id: number) =>
    setCart((c) => c.map((x) => (x.id === id ? { ...x, qty: Math.max(1, x.qty - 1) } : x)));
  const remove = (id: number) => setCart((c) => c.filter((x) => x.id !== id));

  const lines = cart.map((c) => {
    const p = PRODUCTS.find((x) => x.id === c.id)!;
    return { ...p, ...c, lineTotal: PRICE * c.qty };
  });
  const subtotal = cart.reduce((s, c) => s + PRICE * c.qty, 0);
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const shipping = subtotal === 0 ? 0 : subtotal >= FREE_SHIP_OVER ? 0 : 6.5;
  const tax = subtotal * 0.0825;
  const total = subtotal + shipping + tax;

  return (
    <Ctx.Provider
      value={{ count, lines, subtotal, shipping, tax, total, add, inc, dec, remove }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
}
