import type { Step } from "./phone";
import type { DemoStart } from "./state";

/*
 * Auto-play scripts, one per place the phone appears. They live outside the components so
 * their identity is stable: the player restarts when `script` or `start` changes.
 */
export const HERO_SCRIPT: Step[] = [
  { tap: "metric-debts", say: "Fungua madeni. Waliochelewa wako juu.", hold: 1700 },
  { tap: "pay-neema", say: "Neema amelipa. Gusa Rekodi.", hold: 1100 },
  { tap: "amount-late", say: "Mfumo unajua malimbikizo yake: TSh 40,000.", hold: 1100 },
  { tap: "confirm", say: "Thibitisha. Risiti iko tayari.", hold: 2600 },
  { tap: "receipt-close", say: "Makusanyo yameongezeka, madeni yamepungua.", hold: 2400 },
];

export const PAY_START: DemoStart = { tab: "contracts" };
export const PAY_SCRIPT: Step[] = [
  { tap: "contract-neema", say: "Chagua mkataba wa mteja.", hold: 1500 },
  { tap: "record", say: "Gusa Rekodi malipo.", hold: 1100 },
  { tap: "amount-late", say: "Weka kiasi, au gusa Malimbikizo.", hold: 1000 },
  { tap: "method-NMB", say: "Chagua njia aliyotumia kulipa.", hold: 1000 },
  { tap: "confirm", say: "Deni linapungua na risiti inatoka.", hold: 3000 },
];

export const DEBT_START: DemoStart = { view: { name: "debts" } };
export const DEBT_SCRIPT: Step[] = [
  { tap: "sms-baraka", say: "Baraka amekosa siku 8. Mtumie SMS.", hold: 2200 },
  { tap: "send", say: "Ujumbe unaenda kutoka kwenye simu yako.", hold: 1800 },
  { tap: "pay-salum", say: "Salum amelipa wiki yake ya kwanza.", hold: 1300 },
  { tap: "confirm", say: "Rekodi, na anatoka kwenye orodha.", hold: 2300 },
];

export const VEHICLE_START: DemoStart = { tab: "vehicles" };
export const VEHICLE_SCRIPT: Step[] = [
  { tap: "tab-contracts", say: "Kila chombo kina mkataba wake.", hold: 1300 },
  { tap: "contract-baraka", say: "Baraka yuko kwenye hatari.", hold: 1700 },
  { tap: "repossess", say: "Boss anachukua chombo.", hold: 2800 },
];

export const CUSTOMER_START: DemoStart = { tab: "customers" };
export const CUSTOMER_SCRIPT: Step[] = [
  { tap: "call-baraka", say: "Mpigie mteja kwa kugusa mara moja.", hold: 2200 },
  { tap: "customer-baraka", say: "Fungua taarifa zake. Mdhamini yuko hapo hapo.", hold: 2600 },
  { tap: "back", say: "Rudi kwenye orodha ya wateja.", hold: 1400 },
];

export const SMS_START: DemoStart = { view: { name: "contract", id: "neema" } };
export const SMS_SCRIPT: Step[] = [
  { tap: "remind", say: "Gusa Tuma SMS kwenye mkataba.", hold: 3000 },
  { tap: "send", say: "Jina, kiasi na namba ya kulipia vimeshajazwa.", hold: 2400 },
];
