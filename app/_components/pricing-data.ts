import type { Msg } from "../_i18n/translate";

/**
 * Prices and refund rules, one source for the landing page, /bei, /masharti and
 * /kurudishiwa-pesa. Same prices as Simamia App
 * (Simamia_App/website/const/packages.const.ts and refund.const.ts): change both.
 */
export const TRIAL_DAYS = 14;
export const MONTH_PRICE = 10_000;

export const PLANS: { name: Msg; days: number; price: number; saves?: number }[] = [
  { name: "Siku 1", days: 1, price: 500 },
  { name: "Wiki 1", days: 7, price: 3_000 },
  { name: "Mwezi 1", days: 30, price: MONTH_PRICE },
  { name: "Miezi 3", days: 90, price: 28_000, saves: 3 * MONTH_PRICE - 28_000 },
  { name: "Miezi 6", days: 180, price: 50_000, saves: 6 * MONTH_PRICE - 50_000 },
  { name: "Mwaka 1", days: 365, price: 90_000, saves: 12 * MONTH_PRICE - 90_000 },
];

/** AI is not built in Simamia Chombo yet, so these are shown as "coming soon" and cannot be bought. */
export const AI_PACK = { credits: 500, price: 2_000 };
export const MONTH_AI_CREDITS = 200;

export const REFUND_DAYS = 7;
export const REFUND_PAYOUT_DAYS = "3–5";
export const REFUND_REPLY_DAYS = 2;

export const tsh = (n: number) => `TSh ${n.toLocaleString("en-US")}`;
