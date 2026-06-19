"use client";

import { useCart } from "./CartProvider";
import { ACCENT, PRICE, money, type Product } from "@/lib/products";

const STRIPES =
  "repeating-linear-gradient(135deg,rgba(255,255,255,0.18) 0 2px,transparent 2px 16px)";

export default function ProductCard({
  p,
  variant,
}: {
  p: Product;
  variant: "home" | "catalog";
}) {
  const { add } = useCart();

  return (
    <div className="flex flex-col overflow-hidden rounded-[14px] border border-[#EADFC9] bg-[#FCF8EE]">
      <div className="relative aspect-[4/5]" style={{ backgroundColor: p.tint }}>
        <div className="absolute inset-0" style={{ backgroundImage: STRIPES }} />
        <div className="absolute left-3 top-3 font-mono text-[10px] tracking-[1px] text-[rgba(67,56,47,0.45)]">
          {p.code}
        </div>
        <div
          className="serif absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[5px] border bg-[#FCF8EE] px-[11px] py-1 text-[14px] font-semibold"
          style={{ borderColor: "rgba(231,199,204,0.8)", color: ACCENT }}
        >
          Nuniz
        </div>
        <div className="absolute bottom-3 left-0 right-0 text-center font-mono text-[9px] tracking-[1.5px] text-[rgba(67,56,47,0.45)]">
          [ product shot ]
        </div>
      </div>
      <div className="p-4">
        <div className="serif text-[21px] leading-[1.1] text-[#43382F]">{p.n}</div>
        <div className="my-1 mb-3 text-[11px] uppercase tracking-[1px] text-[#A8978A]">
          Triangle set{variant === "catalog" ? ` · ${p.famLabel}` : ""}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[15px] text-[#5C5048]">{money(PRICE)}</span>
          {variant === "home" ? (
            <button
              onClick={() => add(p.id)}
              className="rounded-full border bg-transparent px-[14px] py-2 text-[10px] uppercase tracking-[1.5px]"
              style={{ borderColor: ACCENT, color: ACCENT }}
            >
              Add
            </button>
          ) : (
            <button
              onClick={() => add(p.id)}
              className="rounded-full border-none px-4 py-[9px] text-[10px] uppercase tracking-[1.5px] text-white"
              style={{ background: ACCENT }}
            >
              Add to bag
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
