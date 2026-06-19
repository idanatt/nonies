export type Family = "pink" | "warm" | "cool";

export type Product = {
  id: number;
  n: string;
  code: string;
  tint: string;
  fam: Family;
  famLabel: string;
};

export const PRODUCTS: Product[] = [
  { id: 0, n: "Sunshine Pink", code: "01", tint: "#F3C3CD", fam: "pink", famLabel: "Pink" },
  { id: 1, n: "Coral Glow", code: "02", tint: "#EF6A4E", fam: "warm", famLabel: "Warm" },
  { id: 2, n: "Lemon Splash", code: "03", tint: "#F4E78D", fam: "warm", famLabel: "Warm" },
  { id: 3, n: "Ocean Breeze", code: "04", tint: "#BCE6DD", fam: "cool", famLabel: "Cool" },
  { id: 4, n: "Tropical Lime", code: "05", tint: "#C7E15C", fam: "cool", famLabel: "Cool" },
  { id: 5, n: "Peachy Dream", code: "06", tint: "#F7CDB2", fam: "warm", famLabel: "Warm" },
  { id: 6, n: "Sky Kiss", code: "07", tint: "#CBB8E6", fam: "cool", famLabel: "Cool" },
];

export const PRICE = 72;
export const FREE_SHIP_OVER = 75;
export const ACCENT = "#D5868F"; // Rose (design default)

export const FEATURED_IDS = [0, 3, 5, 6];

export const money = (n: number) => "$" + n.toFixed(2);
