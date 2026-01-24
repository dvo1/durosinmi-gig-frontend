export const formatCurrency = (value?: string | number) =>
  value ? "₦" + value.toLocaleString("en", { currency: "NGN" }).toString() : 0;

