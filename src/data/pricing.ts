/** Program prices in PKR. `list` is shown struck through; `launch` is the pay-in-full price now; `monthly` totals a little more. */
export type Price = { list: number; launch: number; unit?: string; monthly?: { months: number; amount: number } };

export const PRICES: Record<"diploma" | "bootcamp", Price> = {
  diploma:  { list: 60000, launch: 45000, monthly: { months: 6, amount: 8000 } },
  bootcamp: { list: 30000, launch: 22000, monthly: { months: 3, amount: 8000 } },
};

export const PRICE_NOTE = "Launch price for the first cohort. You pay only after you are accepted.";
export const pkr = (n: number) => `PKR ${n.toLocaleString("en-US")}`;

/** Next cohort, all programs. Update these strings for each new intake (applyByISO is the last day applications are accepted, Pakistan time). */
export const COHORT = { starts: "Friday 1 January 2027", startsShort: "1 Jan", applyBy: "Thursday 31 December", applyByISO: "2026-12-31" };
