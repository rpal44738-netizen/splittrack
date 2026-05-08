export const cn = (...classes) => classes.filter(Boolean).join(" ");

export const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

export const toCurrency = (value) => currency.format(Number(value || 0));

export const toMonthLabel = (date) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric" });
