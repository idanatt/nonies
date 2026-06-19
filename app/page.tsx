import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, FEATURED_IDS, ACCENT, FREE_SHIP_OVER } from "@/lib/products";

export default function Home() {
  const featured = FEATURED_IDS.map((id) => PRODUCTS.find((p) => p.id === id)!);

  return (
    <main>
      {/* HERO */}
      <section className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 px-8 pb-10 pt-16 md:grid-cols-2">
        <div>
          <div className="mb-5 flex items-center gap-[10px]">
            <span className="text-[13px]" style={{ color: ACCENT }}>
              ♡
            </span>
            <span className="text-[11px] uppercase tracking-[3px] text-[#A8978A]">
              Summer &apos;26 Collection
            </span>
          </div>
          <h1 className="serif m-0 mb-[22px] text-[64px] font-semibold leading-[1.02] tracking-[-0.5px] text-[#43382F]">
            Sun-kissed swim,
            <br />
            made to play.
          </h1>
          <p className="m-0 mb-8 max-w-[420px] text-[16px] leading-[1.7] text-[#7C6F66]">
            Hand-finished triangle sets with signature gold trim, in seven pastel shades of
            summer. Tie it your way and chase the light.
          </p>
          <div className="flex items-center gap-[14px]">
            <Link
              href="/shop"
              className="rounded-full border-none px-8 py-4 text-[13px] uppercase tracking-[2px] text-white"
              style={{ background: ACCENT }}
            >
              Shop the collection
            </Link>
            <Link
              href="/shop"
              className="border-b border-[#C9BBA4] pb-[3px] text-[13px] uppercase tracking-[1.5px] text-[#43382F]"
            >
              View colorways
            </Link>
          </div>
        </div>
        <div
          className="relative aspect-[4/5] overflow-hidden rounded-[18px]"
          style={{ background: "linear-gradient(160deg,#F7D3DA,#F3C3CD 55%,#EFD9C4)" }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg,rgba(255,255,255,0.16) 0 2px,transparent 2px 18px)",
            }}
          />
          <div
            className="serif absolute left-[18px] top-[18px] rounded-[6px] border border-[#E7C7CC] bg-[#FCF8EE] px-3 py-[5px] text-[15px] font-semibold"
            style={{ color: ACCENT }}
          >
            Nuniz
          </div>
          <div className="absolute inset-0 flex items-end justify-center p-7">
            <span className="rounded-[6px] bg-[rgba(252,248,238,0.7)] px-3 py-[6px] font-mono text-[11px] tracking-[2px] text-[rgba(67,56,47,0.5)]">
              [ campaign image — hero ]
            </span>
          </div>
        </div>
      </section>

      {/* COLORWAY STRIP */}
      <section className="mx-auto max-w-[1200px] px-8 pb-2 pt-9">
        <div className="mb-[30px] text-center">
          <div className="mb-2 text-[11px] uppercase tracking-[3px] text-[#A8978A]">
            Seven shades of summer
          </div>
          <h2 className="serif m-0 text-[38px] font-semibold text-[#43382F]">
            Find your colorway
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-[30px]">
          {PRODUCTS.map((p) => (
            <Link
              key={p.id}
              href="/shop"
              className="flex w-[110px] flex-col items-center gap-[10px]"
            >
              <div
                className="h-[62px] w-[62px] rounded-full border-[3px] border-[#FCF8EE]"
                style={{ backgroundColor: p.tint, boxShadow: "0 0 0 1px #E5DAC2" }}
              />
              <div className="text-center">
                <div className="text-[9px] tracking-[2px] text-[#B6A99A]">{p.code}</div>
                <div className="mt-[2px] text-[12px] tracking-[0.5px] text-[#5C5048]">{p.n}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-[1200px] px-8 pb-6 pt-14">
        <div className="mb-[26px] flex items-end justify-between">
          <h2 className="serif m-0 text-[32px] font-semibold text-[#43382F]">Best loved</h2>
          <Link
            href="/shop"
            className="border-b pb-[2px] text-[12px] uppercase tracking-[1.5px]"
            style={{ color: ACCENT }}
          >
            See all 7 →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} p={p} variant="home" />
          ))}
        </div>
      </section>

      {/* PROMISE BAND */}
      <section className="mt-12 border-y border-[#EADFC9] bg-[#FCF8EE]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-8 py-12 text-center md:grid-cols-3">
          {[
            ["♡", "Small-batch made", "Each set is cut and hand-finished in limited runs, never mass produced."],
            ["♢", "Signature gold trim", "Delicate gold edging and adjustable ties on every piece."],
            ["✦", "Free shipping", `Complimentary delivery on every order over $${FREE_SHIP_OVER}.`],
          ].map(([icon, title, body]) => (
            <div key={title}>
              <div className="mb-[10px] text-[18px]" style={{ color: ACCENT }}>
                {icon}
              </div>
              <div className="serif mb-[6px] text-[22px] text-[#43382F]">{title}</div>
              <p className="m-0 text-[13px] leading-[1.6] text-[#8C7F74]">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
