"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { ACCENT, FREE_SHIP_OVER, money } from "@/lib/products";

const INPUT =
  "w-full rounded-[10px] border border-[#DCD0B8] bg-[#FCF8EE] px-4 py-[14px] text-[14px] text-[#4B403A]";

export default function Checkout() {
  const { lines, subtotal, shipping, tax, total, inc, dec, remove } = useCart();
  const empty = lines.length === 0;

  return (
    <main className="mx-auto max-w-[1100px] px-8 pb-6 pt-12">
      <div className="mb-[30px]">
        <Link href="/shop" className="text-[12px] uppercase tracking-[1.5px] text-[#A8978A]">
          ← Continue shopping
        </Link>
        <h1 className="serif m-0 mt-[10px] text-[42px] font-semibold text-[#43382F]">Checkout</h1>
      </div>

      {empty ? (
        <div className="rounded-[16px] border border-[#EADFC9] bg-[#FCF8EE] py-20 text-center">
          <div className="mb-3 text-[26px]" style={{ color: ACCENT }}>
            ♡
          </div>
          <div className="serif text-[26px] text-[#43382F]">Your bag is empty</div>
          <p className="my-[10px] mb-6 text-[14px] text-[#8C7F74]">
            Pick a colorway and it&apos;ll show up here.
          </p>
          <Link
            href="/shop"
            className="inline-block rounded-full border-none px-[30px] py-[14px] text-[12px] uppercase tracking-[2px] text-white"
            style={{ background: ACCENT }}
          >
            Shop the collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.3fr_1fr]">
          {/* FORM */}
          <div>
            <div className="serif mb-4 text-[24px] text-[#43382F]">Contact</div>
            <input placeholder="Email address" className={`${INPUT} mb-[30px]`} />

            <div className="serif mb-4 text-[24px] text-[#43382F]">Shipping address</div>
            <div className="mb-3 grid grid-cols-2 gap-3">
              <input placeholder="First name" className={INPUT} />
              <input placeholder="Last name" className={INPUT} />
            </div>
            <input placeholder="Address" className={`${INPUT} mb-3`} />
            <div className="mb-[30px] grid grid-cols-[2fr_1fr_1fr] gap-3">
              <input placeholder="City" className={INPUT} />
              <input placeholder="State" className={INPUT} />
              <input placeholder="ZIP" className={INPUT} />
            </div>

            <div className="serif mb-4 text-[24px] text-[#43382F]">Payment</div>
            <input placeholder="Card number" className={`${INPUT} mb-3`} />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="MM / YY" className={INPUT} />
              <input placeholder="CVC" className={INPUT} />
            </div>
          </div>

          {/* SUMMARY */}
          <div className="rounded-[16px] border border-[#EADFC9] bg-[#FCF8EE] p-[26px]">
            <div className="serif mb-5 text-[24px] text-[#43382F]">Your bag</div>
            <div className="mb-[22px] flex flex-col gap-[18px]">
              {lines.map((l) => (
                <div key={l.id} className="flex items-center gap-[14px]">
                  <div
                    className="relative h-[78px] w-[62px] flex-none overflow-hidden rounded-[9px]"
                    style={{ backgroundColor: l.tint }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(135deg,rgba(255,255,255,0.2) 0 2px,transparent 2px 12px)",
                      }}
                    />
                    <div
                      className="serif absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[3px] bg-[#FCF8EE] px-[5px] py-px text-[9px]"
                      style={{ color: ACCENT }}
                    >
                      Nuniz
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="serif text-[18px] leading-[1.1] text-[#43382F]">{l.n}</div>
                    <div className="my-[2px] mb-2 text-[11px] tracking-[0.5px] text-[#A8978A]">
                      Triangle set
                    </div>
                    <div className="flex items-center gap-[10px]">
                      <div className="flex items-center overflow-hidden rounded-full border border-[#DCD0B8]">
                        <button
                          onClick={() => dec(l.id)}
                          className="px-[10px] py-[3px] text-[14px] text-[#7C6F66]"
                        >
                          −
                        </button>
                        <span className="min-w-[18px] px-1 py-[3px] text-center text-[12px]">
                          {l.qty}
                        </span>
                        <button
                          onClick={() => inc(l.id)}
                          className="px-[10px] py-[3px] text-[14px] text-[#7C6F66]"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => remove(l.id)}
                        className="text-[10px] uppercase tracking-[1px] text-[#B6A99A]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-[14px] text-[#5C5048]">{money(l.lineTotal)}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-[11px] border-t border-[#EADFC9] pt-[18px] text-[13px] text-[#7C6F66]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : money(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated tax</span>
                <span>{money(tax)}</span>
              </div>
            </div>
            <div className="mt-[18px] flex items-baseline justify-between border-t border-[#EADFC9] pt-[18px]">
              <span className="serif text-[22px] text-[#43382F]">Total</span>
              <span className="serif text-[26px] text-[#43382F]">{money(total)}</span>
            </div>
            <button
              className="mt-[22px] w-full rounded-full border-none p-4 text-[13px] uppercase tracking-[2px] text-white"
              style={{ background: ACCENT }}
            >
              Place order
            </button>
            <div className="mt-[14px] text-center text-[11px] tracking-[0.5px] text-[#B6A99A]">
              ♡ Secure checkout · Free shipping over ${FREE_SHIP_OVER}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
