import type { Msg } from "../_i18n/translate";
import type { DemoStart } from "./demo/state";
import { FEATURE_LINKS } from "./ui";

type Href = (typeof FEATURE_LINKS)[number]["href"];

/** What each feature page is about, for the index on the home page and /huduma. */
export const FEATURES: { href: Href; title: Msg; body: Msg; start: DemoStart }[] = [
  {
    href: "/huduma/vyombo",
    title: "Vyombo",
    body: "Sajili pikipiki, bajaji na guta kwa chassis na namba ya usajili. Jua kipi kinapatikana na kipi kiko kwa mteja.",
    start: { tab: "vehicles" },
  },
  {
    href: "/huduma/wateja",
    title: "Wateja na wadhamini",
    body: "Jina, simu na mdhamini wa kila mteja mahali pamoja. Piga simu moja kwa moja kutoka kwenye app.",
    start: { tab: "customers" },
  },
  {
    href: "/huduma/mikataba",
    title: "Mikataba",
    body: "Weka jumla na kiasi cha kila malipo. Mfumo unakuonyesha idadi ya malipo na tarehe ya kumaliza.",
    start: { view: { name: "contract", id: "juma" } },
  },
  {
    href: "/huduma/malipo",
    title: "Malipo",
    body: "Rekodi Airtel Money, NMB au fedha taslimu. Deni linapungua palepale na historia yote inabaki.",
    start: { view: { name: "pay", id: "neema" } },
  },
  {
    href: "/huduma/madeni",
    title: "Madeni",
    body: "Kilichotakiwa hadi leo, kilichochelewa na vipindi vilivyokosa. Waliochelewa zaidi wanakaa juu.",
    start: { view: { name: "debts" } },
  },
  {
    href: "/huduma/ukumbusho",
    title: "Ukumbusho wa SMS",
    body: "Ujumbe wenye jina, kiasi na namba ya kulipia, umeandikwa tayari. Wewe unatuma tu.",
    start: { view: { name: "sms", id: "neema" } },
  },
];
