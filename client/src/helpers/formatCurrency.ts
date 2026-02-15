import currency from "currency.js";

export const formatCurrency = (value: string, symbol = "kr", separator = " ") => {
  return currency(("" + value).replace(",", ".")).format({
    symbol: symbol,
    separator: separator,
    decimal: ",",
    pattern: "# !"
  }).replace(",00", "").trim();
}
