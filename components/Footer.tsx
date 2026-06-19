import Link from "next/link";
import { ACCENT } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#E5DAC2]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-10 px-8 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="serif text-[26px] font-bold" style={{ color: ACCENT }}>
            Nuniz
          </div>
          <div className="my-[2px] mb-4 text-[9px] tracking-[5px] text-[#A8978A]">SWIMWEAR</div>
          <p className="m-0 max-w-[280px] text-[13px] leading-[1.7] text-[#8C7F74]">
            Pastel triangle sets with gold trim, hand-finished in small batches.
          </p>
        </div>
        <div>
          <div className="mb-[14px] text-[11px] uppercase tracking-[2px] text-[#43382F]">Shop</div>
          <div className="flex flex-col gap-[9px] text-[13px] text-[#8C7F74]">
            <Link href="/shop">All colorways</Link>
            <Link href="/shop">New arrivals</Link>
            <Link href="/checkout">Your bag</Link>
          </div>
        </div>
        <div>
          <div className="mb-[14px] text-[11px] uppercase tracking-[2px] text-[#43382F]">
            Stay in the sun
          </div>
          <p className="m-0 mb-3 text-[13px] leading-[1.6] text-[#8C7F74]">
            Early access to drops & restocks.
          </p>
          <div className="flex gap-2">
            <input
              placeholder="Email"
              className="flex-1 rounded-full border border-[#DCD0B8] bg-[#FCF8EE] px-[14px] py-[11px] text-[13px] text-[#4B403A]"
            />
            <button
              className="rounded-full px-5 text-[11px] uppercase tracking-[1.5px] text-white"
              style={{ background: ACCENT }}
            >
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-[#E5DAC2]">
        <div className="mx-auto flex max-w-[1200px] justify-between px-8 py-[18px] text-[11px] tracking-[0.5px] text-[#B6A99A]">
          <span>© 2026 Nuniz Swimwear</span>
          <span>Made with ♡ in small batches</span>
        </div>
      </div>
    </footer>
  );
}
