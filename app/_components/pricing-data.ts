import type { Msg } from "../_i18n/translate";

/**
 * Prices and refund rules, one source for the landing page, /bei, /masharti and
 * /kurudishiwa-pesa. The monthly prices are Simamia Chombo's own; the trial, the refund rules and
 * the AI pack are the same as Simamia App (Simamia_App/website/const): change both.
 */
export const TRIAL_DAYS = 14;

/**
 * Price of one month, by how many vehicles are with customers on the day of payment. The app shows the
 * same numbers from the server (server/src/lib/const.ts, PRICE_TIERS): change both.
 */
export const PRICE_TIERS: { name: Msg; price: number }[] = [
  { name: "Vyombo 1–3", price: 5_000 },
  { name: "Vyombo 4–15", price: 10_000 },
  { name: "Vyombo 16–40", price: 20_000 },
  { name: "Vyombo 41 na zaidi", price: 40_000 },
];
export const FROM_PRICE = PRICE_TIERS[0].price;

/** AI is not built in Simamia Chombo yet, so these are shown as "coming soon" and cannot be bought. */
export const AI_PACK = { credits: 500, price: 2_000 };
export const MONTH_AI_CREDITS = 200;

export const REFUND_DAYS = 7;
export const REFUND_PAYOUT_DAYS = "3–5";
export const REFUND_REPLY_DAYS = 2;

export const tsh = (n: number) => `TSh ${n.toLocaleString("en-US")}`;
