"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";
import { ACCENT } from "@/lib/products";

export default function Nav() {
  const { count } = useCart();
  const path = usePathname();
  const linkColor = (active: boolean) => (active ? ACCENT : "#7C6F66");

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5DAC2] bg-[rgba(244,236,215,0.86)] backdrop-blur-[10px]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-8 py-4">
        <Link href="/" className="leading-[0.9]">
          <div className="serif text-[30px] font-bold tracking-[0.5px]" style={{ color: ACCENT }}>
            Nuniz
          </div>
          <div className="mt-[2px] pl-[2px] text-[9px] tracking-[5px] text-[#A8978A]">
            SWIMWEAR
          </div>
        </Link>
        <nav className="flex items-center gap-[34px] text-[13px] uppercase tracking-[1.5px]">
          <Link href="/" style={{ color: linkColor(path === "/") }}>
            Home
          </Link>
          <Link href="/shop" style={{ color: linkColor(path === "/shop") }}>
            Shop
          </Link>
          <Link href="/shop" style={{ color: "#7C6F66" }}>
            Colorways
          </Link>
        </nav>
        <Link
          href="/checkout"
          className="flex items-center gap-[9px] rounded-full border border-[#D8CBB2] px-4 py-2"
        >
          <span className="text-[15px]">♡</span>
          <span className="text-[12px] uppercase tracking-[1.5px]">Bag</span>
          <span
            className="inline-flex h-5 min-w-5 items-center justify-center rounded-full px-[5px] text-[11px] text-white"
            style={{ background: ACCENT }}
          >
            {count}
          </span>
        </Link>
      </div>
    </header>
  );
}
