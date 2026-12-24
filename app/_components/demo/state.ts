import type { Msg } from "../../_i18n/translate";

/**
 * State for the app demo on the website. Everything here is made-up data, but the
 * sums are the real ones: `financials` follows calculateContractFinancials in
 * server/src/lib/calculations.ts. Change both together.
 */
export type Freq = "daily" | "weekly" | "monthly";
export type DemoStatus = "ok" | "late" | "none" | "risk" | "done";
export type Role = "boss" | "staff";
export type Tab = "home" | "contracts" | "customers" | "vehicles" | "more";
export type VehicleKind = "Pikipiki" | "Bajaji" | "Guta";
export type Method = "Airtel Money" | "NMB" | "Fedha taslimu";

export const METHODS: Method[] = ["Airtel Money", "NMB", "Fedha taslimu"];
export const FREQ_LABEL: Record<Freq, Msg> = { daily: "Kila siku", weekly: "Kila wiki", monthly: "Kila mwezi" };
/** Missed periods before a customer becomes "Hatari". */
export const RISK_LIMIT: Record<Freq, number> = { daily: 7, weekly: 3, monthly: 2 };

export type Contract = {
  id: string;
  name: string;
  phone: string;
  guarantor: string;
  guarantorPhone: string;
  vehicle: VehicleKind;
  plate: string;
  freq: Freq;
  total: number;
  installment: number;
  /** Periods passed since the start date. */
  elapsed: number;
  paid: number;
  repossessed?: boolean;
};

export type Payment = { id: number; contractId: string; name: string; amount: number; method: Method; by: string; when: string };

export type View =
  | { name: "tabs" }
  | { name: "debts" }
  | { name: "contract"; id: string }
  | { name: "pay"; id: string }
  | { name: "sms"; id: string }
  | { name: "receipt"; paymentId: number };

export type Mission = "debts" | "pay" | "sms" | "staff" | "finish";

export type DemoState = {
  role: Role;
  tab: Tab;
  /** Screens opened on top of the tabs; the last one is showing. */
  stack: View[];
  contracts: Contract[];
  payments: Payment[];
  amount: number;
  method: Method;
  toast: string | null;
  done: Mission[];
};

export function financials(c: Pick<Contract, "total" | "installment" | "freq" | "elapsed" | "paid">) {
  const count = Math.max(1, Math.ceil(c.total / c.installment));
  const remaining = Math.max(0, c.total - c.paid);
  const due = Math.min(c.elapsed * c.installment, c.total);
  const overdue = Math.max(0, due - c.paid);
  const missed = overdue > 0 ? Math.ceil(overdue / c.installment) : 0;
  let status: DemoStatus = "ok";
  if (remaining <= 0) status = "done";
  else if (missed >= RISK_LIMIT[c.freq]) status = "risk";
  else if (c.paid === 0 && c.elapsed >= 1) status = "none";
  else if (overdue > 0) status = "late";
  return { count, remaining, due, overdue, missed, status, percent: Math.min(100, Math.round((c.paid / c.total) * 100)) };
}

const contracts: Contract[] = [
  { id: "neema", name: "Neema Mollel", phone: "0713 *** 482", guarantor: "Peter Mollel", guarantorPhone: "0765 *** 901", vehicle: "Bajaji", plate: "T 915 DFR", freq: "daily", total: 1_940_000, installment: 20_000, elapsed: 42, paid: 800_000 },
  { id: "baraka", name: "Baraka Mushi", phone: "0688 *** 317", guarantor: "Elia Mushi", guarantorPhone: "0754 *** 210", vehicle: "Pikipiki", plate: "MC 117 CZX", freq: "daily", total: 2_400_000, installment: 10_000, elapsed: 51, paid: 430_000 },
  { id: "salum", name: "Salum Kombo", phone: "0719 *** 064", guarantor: "Mwajuma Kombo", guarantorPhone: "0782 *** 553", vehicle: "Bajaji", plate: "T 204 EGK", freq: "weekly", total: 4_200_000, installment: 70_000, elapsed: 1, paid: 0 },
  { id: "juma", name: "Juma Hassan", phone: "0756 *** 128", guarantor: "Hassan Ali", guarantorPhone: "0715 *** 740", vehicle: "Pikipiki", plate: "MC 482 DKT", freq: "daily", total: 2_400_000, installment: 10_000, elapsed: 173, paid: 1_730_000 },
  { id: "zawadi", name: "Zawadi Omary", phone: "0693 *** 275", guarantor: "Omary Said", guarantorPhone: "0744 *** 386", vehicle: "Pikipiki", plate: "MC 640 DYL", freq: "monthly", total: 3_000_000, installment: 300_000, elapsed: 4, paid: 1_200_000 },
  { id: "rehema", name: "Rehema Ally", phone: "0767 *** 531", guarantor: "Ally Bakari", guarantorPhone: "0712 *** 098", vehicle: "Guta", plate: "MC 903 EAB", freq: "weekly", total: 1_800_000, installment: 60_000, elapsed: 30, paid: 1_800_000 },
];

export const FREE_VEHICLES: { vehicle: VehicleKind; plate: string }[] = [
  { vehicle: "Pikipiki", plate: "MC 771 EFA" },
  { vehicle: "Guta", plate: "MC 358 DZT" },
];

const payments: Payment[] = [
  { id: 1, contractId: "juma", name: "Juma Hassan", amount: 10_000, method: "Airtel Money", by: "Asha", when: "Leo, 08:14" },
  { id: 2, contractId: "zawadi", name: "Zawadi Omary", amount: 300_000, method: "NMB", by: "Boss", when: "Jana, 16:40" },
  { id: 3, contractId: "neema", name: "Neema Mollel", amount: 20_000, method: "Airtel Money", by: "Asha", when: "Juzi, 18:02" },
];

/** Collected this week before the visitor records anything. */
const WEEK_BASE = 1_240_000;
const WEEK_COUNT = 86;

export type DemoStart = { role?: Role; tab?: Tab; view?: View };

export function initialState(start: DemoStart = {}): DemoState {
  const view = start.view;
  const contract = view && "id" in view ? contracts.find((c) => c.id === view.id) : undefined;
  return {
    role: start.role ?? "boss",
    tab: start.tab ?? "home",
    stack: view && view.name !== "tabs" ? [view] : [],
    contracts,
    payments,
    amount: contract ? suggestedAmount(contract) : 0,
    method: "Airtel Money",
    toast: null,
    done: [],
  };
}

export function suggestedAmount(c: Contract) {
  const f = financials(c);
  return Math.min(f.remaining, f.overdue || c.installment);
}

export function summary(s: DemoState) {
  const live = s.contracts.filter((c) => !c.repossessed);
  const rows = live.map((c) => ({ c, f: financials(c) }));
  const debtors = rows.filter((r) => r.f.overdue > 0).sort((a, b) => b.f.missed - a.f.missed || b.f.overdue - a.f.overdue);
  const active = rows.filter((r) => r.f.status !== "done");
  const added = s.payments.filter((p) => p.id > payments.length);
  return {
    debtors,
    overdue: debtors.reduce((sum, r) => sum + r.f.overdue, 0),
    active: active.length,
    onTime: active.filter((r) => r.f.status === "ok").length,
    week: WEEK_BASE + added.reduce((sum, p) => sum + p.amount, 0),
    weekCount: WEEK_COUNT + added.length,
  };
}

export type DemoAction =
  | { type: "tab"; tab: Tab }
  | { type: "open"; view: View }
  | { type: "back" }
  | { type: "amount"; amount: number }
  | { type: "method"; method: Method }
  | { type: "pay" }
  | { type: "sms" }
  | { type: "role"; role: Role }
  | { type: "repossess"; id: string }
  | { type: "toast"; text: string | null }
  | { type: "reset"; start?: DemoStart };

const mark = (s: DemoState, ...m: Mission[]) => [...new Set([...s.done, ...m])];
export const money = (n: number) => n.toLocaleString("en-US");

export function reducer(s: DemoState, a: DemoAction): DemoState {
  const top = s.stack.at(-1);
  switch (a.type) {
    case "tab":
      return { ...s, tab: a.tab, stack: [], toast: null };
    case "open": {
      const view = a.view;
      const contract = view.name === "pay" ? s.contracts.find((c) => c.id === view.id) : undefined;
      return {
        ...s,
        stack: [...s.stack, view],
        toast: null,
        amount: contract ? suggestedAmount(contract) : s.amount,
        done: view.name === "debts" ? mark(s, "debts") : s.done,
      };
    }
    case "back":
      return { ...s, stack: s.stack.slice(0, -1), toast: null };
    case "amount":
      return { ...s, amount: a.amount };
    case "method":
      return { ...s, method: a.method };
    case "pay": {
      if (top?.name !== "pay") return s;
      const c = s.contracts.find((x) => x.id === top.id);
      if (!c) return s;
      const { remaining } = financials(c);
      if (s.amount <= 0) return { ...s, toast: "Weka kiasi kilicholipwa." };
      if (s.amount > remaining) return { ...s, toast: `Kiasi kimezidi deni lililobaki: TSh ${money(remaining)}` };
      const finished = s.amount === remaining;
      const payment: Payment = {
        id: Math.max(...s.payments.map((p) => p.id)) + 1,
        contractId: c.id,
        name: c.name,
        amount: s.amount,
        method: s.method,
        by: s.role === "boss" ? "Boss" : "Asha",
        when: "Sasa hivi",
      };
      return {
        ...s,
        contracts: s.contracts.map((x) => (x.id === c.id ? { ...x, paid: x.paid + s.amount } : x)),
        payments: [payment, ...s.payments],
        stack: [...s.stack.slice(0, -1), { name: "receipt", paymentId: payment.id }],
        toast: finished ? "Mkataba umekamilika. Chombo ni cha mteja." : "Malipo yamehifadhiwa",
        done: finished ? mark(s, "pay", "finish") : mark(s, "pay"),
      };
    }
    case "sms":
      return { ...s, stack: s.stack.slice(0, -1), toast: "Kwenye simu yako, SMS ingetumwa sasa", done: mark(s, "sms") };
    case "role":
      return { ...s, role: a.role, toast: null, done: a.role === "staff" ? mark(s, "staff") : s.done };
    case "repossess":
      if (s.role !== "boss") return s;
      return {
        ...s,
        contracts: s.contracts.map((c) => (c.id === a.id ? { ...c, repossessed: true } : c)),
        stack: [],
        tab: "vehicles",
        toast: "Chombo kimerudi. Historia ya mkataba inabaki.",
      };
    case "toast":
      return { ...s, toast: a.text };
    case "reset":
      return initialState(a.start);
  }
}
