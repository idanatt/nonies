"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, ACCENT, type Family } from "@/lib/products";

const CHIPS: { label: string; value: "all" | Family }[] = [
  { label: "All", value: "all" },
  { label: "Pink", value: "pink" },
  { label: "Warm", value: "warm" },
  { label: "Cool", value: "cool" },
];

export default function Shop() {
  const [filter, setFilter] = useState<"all" | Family>("all");
  const catalog = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.fam === filter);

  return (
    <main className="mx-auto max-w-[1200px] px-8 pb-6 pt-14">
      <div className="mb-[14px] text-center">
        <div className="mb-[10px] text-[11px] uppercase tracking-[3px] text-[#A8978A]">
          The Collection
        </div>
        <h1 className="serif m-0 text-[46px] font-semibold text-[#43382F]">
          Triangle sets, seven ways
        </h1>
      </div>

      <div className="my-7 mb-9 flex flex-wrap justify-center gap-[10px]">
        {CHIPS.map((c) => {
          const active = filter === c.value;
          return (
            <button
              key={c.value}
              onClick={() => setFilter(c.value)}
              className="rounded-full border px-5 py-[9px] text-[12px] uppercase tracking-[1.5px]"
              style={{
                background: active ? ACCENT : "transparent",
                color: active ? "#fff" : "#7C6F66",
                borderColor: active ? ACCENT : "#D8CBB2",
              }}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
        {catalog.map((p) => (
          <ProductCard key={p.id} p={p} variant="catalog" />
        ))}
      </div>
    </main>
  );
}
