import Image from "next/image";
import type { Dispatch, ReactNode } from "react";
import logo from "../../../public/logo.webp";
import { Icon, StatusBadge } from "../ui";
import { VehicleArt } from "../vehicle-art";
import {
  FREE_VEHICLES,
  FREQ_LABEL,
  METHODS,
  financials,
  money,
  summary,
  type Contract,
  type DemoAction,
  type DemoState,
  type Tab,
} from "./state";

/*
 * Screens of the demo phone. They follow the real app (clients/mobile/src): same
 * tabs, titles and button names. `data-tap` names are what the auto-play scripts press.
 */
type ScreenProps = { state: DemoState; dispatch: Dispatch<DemoAction> };

const TABS: { id: Tab; label: string; icon: (p: { className?: string }) => ReactNode }[] = [
  { id: "home", label: "Nyumbani", icon: Icon.Home },
  { id: "contracts", label: "Mikataba", icon: Icon.Doc },
  { id: "customers", label: "Wateja", icon: Icon.Users },
  { id: "vehicles", label: "Vyombo", icon: Icon.Bike },
  { id: "more", label: "Zaidi", icon: Icon.Menu },
];

const press = "transition-transform duration-150 active:scale-[0.97] data-[pressed]:scale-[0.97]";
const box = "rounded-xl border border-line bg-white";

function Btn({
  tap,
  onClick,
  children,
  tone = "primary",
  className = "",
}: {
  tap?: string;
  onClick: () => void;
  children: ReactNode;
  tone?: "primary" | "soft" | "danger";
  className?: string;
}) {
  const tones = {
    primary: "bg-brand-dark text-white",
    soft: "bg-brand-light text-brand-dark",
    danger: "bg-unpaid-bg text-unpaid",
  };
  return (
    <button
      type="button"
      data-tap={tap}
      onClick={onClick}
      className={`flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-[12.5px] font-semibold ${press} ${tones[tone]} ${className}`}
    >
      {children}
    </button>
  );
}

function Bar({ percent, tone = "brand" }: { percent: number; tone?: "brand" | "risk" | "late" }) {
  const color = { brand: "bg-brand", risk: "bg-unpaid", late: "bg-[#d68a1c]" }[tone];
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-line">
      <div className={`h-full w-full origin-left rounded-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${color}`} style={{ transform: `scaleX(${percent / 100})` }} />
    </div>
  );
}

const barTone = (status: string) => (status === "risk" || status === "none" ? "risk" : status === "late" ? "late" : "brand");

function TopBar({ title, dispatch }: { title: string; dispatch: Dispatch<DemoAction> }) {
  return (
    <div className="sticky top-0 z-10 flex items-center gap-1 border-b border-line bg-white px-2 py-2">
      <button type="button" data-tap="back" onClick={() => dispatch({ type: "back" })} aria-label="Rudi" className={`grid size-9 place-items-center rounded-full ${press}`}>
        <Icon.Back />
      </button>
      <p className="text-[14px] font-bold">{title}</p>
    </div>
  );
}

function Home({ state, dispatch }: ScreenProps) {
  const s = summary(state);
  const next = s.debtors[0];
  return (
    <div className="space-y-3 p-3.5">
      <div>
        <p className="text-[17px] font-bold">Habari, {state.role === "boss" ? "Boss" : "Asha"}</p>
        <p className="text-[11.5px] text-muted">Simamia Motors</p>
      </div>
      <div className="relative overflow-hidden rounded-2xl bg-brand-dark p-4 text-white">
        <div className="absolute -right-10 -top-12 size-32 rounded-full bg-white/10" />
        <div className="flex items-center justify-between text-[11px] font-medium text-white/85">
          <span>Makusanyo ya wiki hii</span>
          <span className="tabular-nums">Malipo {s.weekCount}</span>
        </div>
        <p className="mt-1 text-[25px] font-bold tabular-nums">
          <span className="mr-1 text-xs font-medium">TSh</span>
          {money(s.week)}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <button type="button" data-tap="metric-debts" onClick={() => dispatch({ type: "open", view: { name: "debts" } })} className={`rounded-xl bg-unpaid-bg p-3 text-left ${press}`}>
          <p className="text-[11px] font-semibold text-unpaid">Madeni</p>
          <p className="mt-1 text-[16px] font-bold tabular-nums text-unpaid">{money(s.overdue)}</p>
          <p className="mt-0.5 text-[10.5px] text-unpaid">Wateja {s.debtors.length} wamechelewa</p>
        </button>
        <button type="button" data-tap="metric-contracts" onClick={() => dispatch({ type: "tab", tab: "contracts" })} className={`${box} p-3 text-left ${press}`}>
          <p className="text-[11px] font-semibold text-muted">Mikataba</p>
          <p className="mt-1 text-[16px] font-bold tabular-nums">
            {s.onTime} <span className="text-[11px] font-medium text-muted">/ {s.active}</span>
          </p>
          <p className="mt-0.5 text-[10.5px] text-muted">Inayolipwa vizuri</p>
        </button>
      </div>
      {next && (
        <div className={`${box} p-3`}>
          <p className="text-[12px] font-bold">Wasiolipa kwa wakati ({s.debtors.length})</p>
          <button type="button" data-tap="home-debtor" onClick={() => dispatch({ type: "open", view: { name: "contract", id: next.c.id } })} className={`mt-2 flex w-full items-center justify-between gap-2 text-left ${press}`}>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold">{next.c.name}</span>
              <span className="block text-[10.5px] tabular-nums text-muted">{next.c.plate}</span>
            </span>
            <StatusBadge status={next.f.status} />
          </button>
        </div>
      )}
      <div className={`${box} divide-y divide-line`}>
        <p className="px-3 py-2 text-[12px] font-bold">Malipo ya karibuni</p>
        {state.payments.slice(0, 3).map((p) => (
          <div key={p.id} className="flex items-center justify-between gap-2 px-3 py-2">
            <span className="min-w-0">
              <span className="block truncate text-[12.5px] font-medium">{p.name}</span>
              <span className="block text-[10.5px] text-muted">{p.when} · {p.method}</span>
            </span>
            <span className="text-[12px] font-bold tabular-nums">{money(p.amount)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContractRow({ c, dispatch }: { c: Contract; dispatch: Dispatch<DemoAction> }) {
  const f = financials(c);
  return (
    <button type="button" data-tap={`contract-${c.id}`} onClick={() => dispatch({ type: "open", view: { name: "contract", id: c.id } })} className={`${box} block w-full p-3 text-left ${press}`}>
      <span className="flex items-start justify-between gap-2">
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-semibold">{c.name}</span>
          <span className="block text-[10.5px] tabular-nums text-muted">{c.vehicle} · {c.plate}</span>
        </span>
        {c.repossessed ? <span className="rounded-full bg-canvas-2 px-2 py-0.5 text-[10.5px] font-semibold text-muted">Kimechukuliwa</span> : <StatusBadge status={f.status} short={f.status === "ok" ? "Kwa wakati" : undefined} />}
      </span>
      <span className="mt-2.5 block"><Bar percent={f.percent} tone={barTone(f.status)} /></span>
      <span className="mt-1.5 flex justify-between text-[10.5px] tabular-nums text-muted">
        <span>{f.percent}% imelipwa</span>
        <span>Deni {money(f.remaining)}</span>
      </span>
    </button>
  );
}

function Contracts({ state, dispatch }: ScreenProps) {
  return (
    <div className="space-y-2.5 p-3.5">
      <p className="text-[17px] font-bold">Mikataba</p>
      {state.contracts.map((c) => <ContractRow key={c.id} c={c} dispatch={dispatch} />)}
    </div>
  );
}

function Customers({ state, dispatch }: ScreenProps) {
  return (
    <div className="p-3.5">
      <p className="text-[17px] font-bold">Wateja</p>
      <ul className={`${box} mt-3 divide-y divide-line`}>
        {state.contracts.map((c) => (
          <li key={c.id} className="flex items-center gap-2.5 px-3 py-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-light text-[11px] font-bold text-brand-dark">{c.name.split(" ").map((w) => w[0]).join("")}</span>
            <button type="button" data-tap={`customer-${c.id}`} onClick={() => dispatch({ type: "open", view: { name: "contract", id: c.id } })} className={`min-w-0 flex-1 text-left ${press}`}>
              <span className="block truncate text-[12.5px] font-semibold">{c.name}</span>
              <span className="block truncate text-[10.5px] text-muted">Mdhamini: {c.guarantor}</span>
            </button>
            <button type="button" data-tap={`call-${c.id}`} aria-label={`Piga simu kwa ${c.name}`} onClick={() => dispatch({ type: "toast", text: `Kwenye simu yako, ingempigia ${c.name}` })} className={`grid size-9 place-items-center rounded-full bg-brand-light text-brand-dark ${press}`}>
              <Icon.Phone className="size-3.5" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Vehicles({ state }: ScreenProps) {
  const rows = [
    ...state.contracts.map((c) => ({
      vehicle: c.vehicle,
      plate: c.plate,
      label: c.repossessed ? "Kinapatikana" : financials(c).status === "done" ? "Kimekuwa cha mteja" : "Kiko kwa mteja",
      who: c.repossessed ? "Tayari kwa mkataba mpya" : c.name,
    })),
    ...FREE_VEHICLES.map((v) => ({ ...v, label: "Kinapatikana", who: "Tayari kwa mkataba mpya" })),
  ].sort((a, b) => Number(b.label === "Kinapatikana") - Number(a.label === "Kinapatikana"));
  const tone: Record<string, string> = {
    Kinapatikana: "bg-brand-light text-brand-dark",
    "Kiko kwa mteja": "bg-late-bg text-late",
    "Kimekuwa cha mteja": "bg-ok-bg text-ok",
  };
  return (
    <div className="space-y-2.5 p-3.5">
      <p className="text-[17px] font-bold">Vyombo</p>
      {rows.map((v) => (
        <div key={v.plate} className={`${box} flex items-center gap-3 p-2.5`}>
          <span className="grid h-11 w-14 shrink-0 place-items-center rounded-lg bg-canvas-2 px-1.5"><VehicleArt kind={v.vehicle} /></span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12.5px] font-semibold tabular-nums">{v.plate}</span>
            <span className="block truncate text-[10.5px] text-muted">{v.who}</span>
            <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${tone[v.label]}`}>{v.label}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

function More({ state, dispatch }: ScreenProps) {
  const boss = state.role === "boss";
  const soon = (text: string) => dispatch({ type: "toast", text });
  const rows = [
    { label: "Madeni", run: () => dispatch({ type: "open", view: { name: "debts" } }) },
    ...(boss
      ? [
          { label: "Njia za kupokea malipo", run: () => soon("Hapa unaweka namba za kupokea malipo") },
          { label: "Tengeneza code ya mfanyakazi", run: () => soon("Code mpya: K7P-29Q") },
        ]
      : []),
  ];
  return (
    <div className="p-3.5">
      <p className="text-[17px] font-bold">Zaidi</p>
      <p className="mt-0.5 text-[11.5px] text-muted">Umeingia kama {boss ? "Boss" : "Mfanyakazi"}</p>
      <div className={`${box} mt-3 divide-y divide-line`}>
        {rows.map((r) => (
          <button key={r.label} type="button" data-tap={`more-${r.label}`} onClick={r.run} className="flex min-h-11 w-full items-center justify-between px-3 text-left text-[13px] font-medium">
            {r.label} <Icon.Arrow className="size-3.5 text-muted" />
          </button>
        ))}
      </div>
      {!boss && <p className="mt-3 text-[11.5px] leading-relaxed text-muted">Namba za malipo na code za wafanyakazi zinaonekana kwa boss pekee.</p>}
    </div>
  );
}

function Debts({ state, dispatch }: ScreenProps) {
  const s = summary(state);
  return (
    <>
      <TopBar title="Madeni" dispatch={dispatch} />
      <div className="space-y-2.5 p-3.5">
        <div className="rounded-2xl bg-unpaid p-3.5 text-white">
          <p className="text-[11px] text-white/85">Jumla ya madeni yaliyochelewa</p>
          <p className="mt-0.5 text-[22px] font-bold tabular-nums"><span className="mr-1 text-xs font-medium">TSh</span>{money(s.overdue)}</p>
        </div>
        {s.debtors.length === 0 && <p className={`${box} p-4 text-center text-[12.5px] text-muted`}>Hakuna mteja aliyechelewa malipo.</p>}
        {s.debtors.map(({ c, f }) => (
          <div key={c.id} className={`${box} p-3`}>
            <div className="flex items-start justify-between gap-2">
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-semibold">{c.name}</span>
                <span className="block text-[10.5px] tabular-nums text-muted">{c.plate} · {f.missed === 1 ? "Kipindi 1 kimekosa" : `Vipindi ${f.missed} vimekosa`}</span>
              </span>
              <StatusBadge status={f.status} />
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <span className="text-[14px] font-bold tabular-nums text-unpaid">TSh {money(f.overdue)}</span>
              <span className="flex gap-1.5">
                <Btn tap={`sms-${c.id}`} tone="soft" className="!min-h-9 !px-2.5" onClick={() => dispatch({ type: "open", view: { name: "sms", id: c.id } })}><Icon.Chat className="size-3.5" />SMS</Btn>
                <Btn tap={`pay-${c.id}`} className="!min-h-9 !px-2.5" onClick={() => dispatch({ type: "open", view: { name: "pay", id: c.id } })}>Rekodi</Btn>
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function ContractDetail({ state, dispatch, c }: ScreenProps & { c: Contract }) {
  const f = financials(c);
  const open = !c.repossessed && f.status !== "done";
  const history = state.payments.filter((p) => p.contractId === c.id);
  return (
    <>
      <TopBar title="Mkataba" dispatch={dispatch} />
      <div className="space-y-2.5 p-3.5">
        <div className={`${box} p-3.5`}>
          <div className="flex items-start justify-between gap-2">
            <span className="min-w-0">
              <span className="block truncate text-[15px] font-bold">{c.name}</span>
              <span className="block text-[11px] tabular-nums text-muted">{c.vehicle} · {c.plate}</span>
            </span>
            <StatusBadge status={f.status} short={f.status === "ok" ? "Kwa wakati" : undefined} />
          </div>
          <p className="mt-3 text-[11px] text-muted">Deni lililobaki</p>
          <p className="text-[22px] font-bold tabular-nums"><span className="mr-1 text-xs font-medium text-muted">TSh</span>{money(f.remaining)}</p>
          <div className="mt-2"><Bar percent={f.percent} tone={barTone(f.status)} /></div>
          <p className="mt-1.5 text-[10.5px] tabular-nums text-muted">Imelipwa {money(c.paid)} kati ya {money(c.total)}</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className={`${box} p-2.5`}><p className="text-[10.5px] text-muted">{FREQ_LABEL[c.freq]}</p><p className="text-[13px] font-bold tabular-nums">{money(c.installment)}</p></div>
          <div className={`${box} p-2.5`}><p className="text-[10.5px] text-muted">Kilichochelewa</p><p className={`text-[13px] font-bold tabular-nums ${f.overdue ? "text-unpaid" : ""}`}>{money(f.overdue)}</p></div>
        </div>
        {open && (
          <>
            <Btn tap="record" className="w-full" onClick={() => dispatch({ type: "open", view: { name: "pay", id: c.id } })}><Icon.Wallet />Rekodi malipo</Btn>
            <div className="grid grid-cols-2 gap-2">
              <Btn tap="remind" tone="soft" onClick={() => dispatch({ type: "open", view: { name: "sms", id: c.id } })}><Icon.Chat />Tuma SMS</Btn>
              <Btn tap="call" tone="soft" onClick={() => dispatch({ type: "toast", text: `Kwenye simu yako, ingempigia ${c.name}` })}><Icon.Phone />Piga simu</Btn>
            </div>
          </>
        )}
        {f.status === "done" && <p className="rounded-xl bg-ok-bg p-3 text-[12.5px] font-semibold text-ok">Chombo kimekuwa cha mteja.</p>}
        <div className={`${box} p-3`}>
          <p className="text-[10.5px] text-muted">Mdhamini</p>
          <p className="text-[12.5px] font-semibold">{c.guarantor} <span className="font-normal tabular-nums text-muted">{c.guarantorPhone}</span></p>
        </div>
        {history.length > 0 && (
          <div className={`${box} divide-y divide-line`}>
            {history.map((p) => (
              <div key={p.id} className="flex justify-between gap-2 px-3 py-2 text-[11.5px]">
                <span className="text-muted">{p.when} · amerekodi {p.by}</span>
                <span className="font-bold tabular-nums">{money(p.amount)}</span>
              </div>
            ))}
          </div>
        )}
        {open && state.role === "boss" && (
          <Btn tap="repossess" tone="danger" className="w-full" onClick={() => dispatch({ type: "repossess", id: c.id })}>Chukua chombo</Btn>
        )}
        {open && state.role === "staff" && <p className="text-center text-[11px] text-muted">Kuchukua chombo ni kwa boss pekee.</p>}
      </div>
    </>
  );
}

function Pay({ state, dispatch, c }: ScreenProps & { c: Contract }) {
  const f = financials(c);
  const chips = [
    { id: "one", label: "Awamu 1", v: Math.min(c.installment, f.remaining) },
    ...(f.overdue > c.installment ? [{ id: "late", label: "Malimbikizo", v: f.overdue }] : []),
    { id: "all", label: "Deni lote", v: f.remaining },
  ];
  const left = f.remaining - state.amount;
  return (
    <>
      <TopBar title="Rekodi malipo" dispatch={dispatch} />
      <div className="space-y-3 p-3.5">
        <div className={`${box} p-3`}>
          <p className="text-[13px] font-semibold">{c.name}</p>
          <p className="text-[10.5px] tabular-nums text-muted">{c.plate} · Deni {money(f.remaining)}</p>
        </div>
        <label className="block">
          <span className="text-[11.5px] font-semibold">Kiasi kilicholipwa (TSh)</span>
          <input
            inputMode="numeric"
            value={state.amount ? money(state.amount) : ""}
            onChange={(e) => dispatch({ type: "amount", amount: Number(e.target.value.replace(/\D/g, "").slice(0, 9)) })}
            className="mt-1 h-12 w-full rounded-xl border border-line bg-white px-3 text-[19px] font-bold tabular-nums"
          />
        </label>
        <div className="flex flex-wrap gap-1.5">
          {chips.map((q) => (
            <button key={q.id} type="button" data-tap={`amount-${q.id}`} onClick={() => dispatch({ type: "amount", amount: q.v })} aria-pressed={state.amount === q.v} className={`min-h-9 rounded-full border px-3 text-[11.5px] font-semibold ${press} ${state.amount === q.v ? "border-brand-dark bg-brand-light text-brand-dark" : "border-line bg-white"}`}>
              {q.label}
            </button>
          ))}
        </div>
        <fieldset>
          <legend className="text-[11.5px] font-semibold">Njia ya malipo</legend>
          <div className="mt-1 grid gap-1.5">
            {METHODS.map((m) => (
              <button key={m} type="button" data-tap={`method-${m}`} aria-pressed={state.method === m} onClick={() => dispatch({ type: "method", method: m })} className={`flex min-h-10 items-center justify-between rounded-xl border px-3 text-[12.5px] font-medium ${press} ${state.method === m ? "border-brand-dark bg-brand-light text-brand-dark" : "border-line bg-white"}`}>
                {m} {state.method === m && <Icon.Check className="size-3.5" />}
              </button>
            ))}
          </div>
        </fieldset>
        <p className={`text-[11.5px] tabular-nums ${left < 0 ? "font-semibold text-unpaid" : "text-muted"}`}>
          {left < 0 ? "Kiasi kimezidi deni lililobaki." : <>Baada ya malipo haya, deni litabaki <b className="text-ink">TSh {money(left)}</b></>}
        </p>
        <Btn tap="confirm" className="w-full" onClick={() => dispatch({ type: "pay" })}>Thibitisha na toa risiti</Btn>
      </div>
    </>
  );
}

function Receipt({ state, dispatch, paymentId }: ScreenProps & { paymentId: number }) {
  const p = state.payments.find((x) => x.id === paymentId);
  const c = state.contracts.find((x) => x.id === p?.contractId);
  if (!p || !c) return null;
  const f = financials(c);
  return (
    <div className="flex min-h-full flex-col p-3.5">
      <div className="receipt-in rounded-2xl border border-line bg-white p-4">
        <span className="grid size-11 place-items-center rounded-full bg-ok-bg text-ok"><Icon.Check className="size-5" /></span>
        <p className="mt-3 text-[15px] font-bold">Stakabadhi ya malipo</p>
        <p className="mt-1 text-[25px] font-bold tabular-nums"><span className="mr-1 text-xs font-medium text-muted">TSh</span>{money(p.amount)}</p>
        <dl className="mt-3 divide-y divide-dashed divide-line text-[12px]">
          {[["Mteja", c.name], ["Chombo", c.plate], ["Njia", p.method], ["Aliyepokea", p.by], ["Deni lililobaki", `TSh ${money(f.remaining)}`]].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 py-2"><dt className="text-muted">{k}</dt><dd className="font-semibold tabular-nums">{v}</dd></div>
          ))}
        </dl>
        <div className="mt-2 flex items-center justify-between text-[11.5px] text-muted">Hali ya mteja sasa <StatusBadge status={f.status} short={f.status === "ok" ? "Kwa wakati" : undefined} /></div>
      </div>
      <Btn tap="receipt-close" className="mt-3 w-full" onClick={() => dispatch({ type: "tab", tab: "home" })}>Funga</Btn>
    </div>
  );
}

function Sms({ dispatch, c }: ScreenProps & { c: Contract }) {
  const f = financials(c);
  const amount = f.overdue || c.installment;
  return (
    <>
      <TopBar title={`SMS kwa ${c.name.split(" ")[0]}`} dispatch={dispatch} />
      <div className="p-3.5">
        <p className="text-[11px] tabular-nums text-muted">Kwa: {c.phone}</p>
        <p className="receipt-in mt-2 rounded-2xl rounded-br-md bg-brand-light p-3.5 text-[13px] leading-relaxed">
          Habari {c.name}, unadaiwa <b>TSh {money(amount)}</b> kwa chombo <b className="whitespace-nowrap">{c.plate}</b>. Lipa kupitia: Airtel Money 0712 *** 678 (Simamia Motors). Asante.
        </p>
        <p className="mt-3 text-[11.5px] leading-relaxed text-muted">App inaandika ujumbe. Unautuma mwenyewe kutoka kwenye simu yako.</p>
        <Btn tap="send" className="mt-3 w-full" onClick={() => dispatch({ type: "sms" })}><Icon.Chat />Tuma SMS</Btn>
      </div>
    </>
  );
}

const TAB_SCREENS: Record<Tab, (p: ScreenProps) => ReactNode> = { home: Home, contracts: Contracts, customers: Customers, vehicles: Vehicles, more: More };

export function CurrentScreen({ state, dispatch }: ScreenProps) {
  const top = state.stack.at(-1);
  if (!top || top.name === "tabs") {
    const Screen = TAB_SCREENS[state.tab];
    return <Screen state={state} dispatch={dispatch} />;
  }
  if (top.name === "debts") return <Debts state={state} dispatch={dispatch} />;
  if (top.name === "receipt") return <Receipt state={state} dispatch={dispatch} paymentId={top.paymentId} />;
  const c = state.contracts.find((x) => x.id === top.id);
  if (!c) return null;
  if (top.name === "contract") return <ContractDetail state={state} dispatch={dispatch} c={c} />;
  if (top.name === "pay") return <Pay state={state} dispatch={dispatch} c={c} />;
  return <Sms state={state} dispatch={dispatch} c={c} />;
}

export function AppHeader() {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-white px-3.5 py-2">
      <Image src={logo} alt="" width={26} height={26} className="size-6.5 rounded-lg" />
      <p className="font-display text-[13px]">Simamia Chombo</p>
    </div>
  );
}

export function TabBar({ tab, onTab }: { tab: Tab; onTab?: (t: Tab) => void }) {
  return (
    <div className="grid grid-cols-5 border-t border-line bg-white px-1 pb-3 pt-1">
      {TABS.map((t) => (
        <button key={t.id} type="button" data-tap={`tab-${t.id}`} tabIndex={onTab ? undefined : -1} onClick={() => onTab?.(t.id)} aria-current={tab === t.id ? "page" : undefined} className={`flex min-h-11 flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${press} ${tab === t.id ? "text-brand-dark" : "text-muted"}`}>
          <t.icon className="size-[18px]" />
          {t.label}
        </button>
      ))}
    </div>
  );
}
