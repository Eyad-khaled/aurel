export const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatPrice = (value: number) => usd.format(value);

/** Compact form for cards: $3.45M, $780K. */
export const formatPriceShort = (value: number) => {
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    return `$${millions % 1 === 0 ? millions.toFixed(0) : millions.toFixed(2).replace(/0$/, "")}M`;
  }
  return `$${Math.round(value / 1000)}K`;
};

export const formatArea = (sqm: number) =>
  `${new Intl.NumberFormat("en-US").format(sqm)} m²`;

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const formatDate = (iso: string) => dateFmt.format(new Date(iso));

export const pad = (n: number, length = 2) => String(n).padStart(length, "0");
