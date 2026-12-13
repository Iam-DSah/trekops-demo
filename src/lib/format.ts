// Nepal groups digits in lakhs and crores (3,24,500), the same as en-IN.
const npr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const us = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export const rs = (n: number) => `Rs ${npr.format(Math.round(n))}`;
export const usd = (n: number) => `$${us.format(Math.round(n))}`;
export const money = (n: number, cur: "USD" | "NPR") => (cur === "USD" ? usd(n) : rs(n));
export const lakh = (n: number) => `Rs ${(n / 100000).toFixed(1)} lakh`;
export const pct = (n: number, digits = 1) => `${n.toFixed(digits)}%`;

export const initials = (name: string) =>
  name
    .replace(/&/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
