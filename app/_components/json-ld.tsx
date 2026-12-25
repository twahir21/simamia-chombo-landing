import { getT } from "../_i18n/server";
import { localPath } from "../_i18n/translate";
import { PRICE_TIERS } from "./pricing-data";
import { APP_URL, CONTACT_EMAIL, CONTACT_PHONE_TEL, FEATURE_LINKS, SITE_URL } from "./ui";

/** Structured data for search engines. State only what the site itself shows: no invented ratings. */
function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}

/** Home page: the site name Google shows, the company and the product. */
export async function HomeJsonLd() {
  const t = await getT();
  const publisher = { "@id": `${SITE_URL}/#organization` };
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "Organization",
            "@id": publisher["@id"],
            name: "Simamia",
            url: "https://simamia.co.tz",
            logo: `${SITE_URL}/icon.png`,
            email: CONTACT_EMAIL,
            telephone: CONTACT_PHONE_TEL,
            address: { "@type": "PostalAddress", addressCountry: "TZ" },
          },
          { "@type": "WebSite", name: "Simamia Chombo", url: `${SITE_URL}${localPath("/", t.lang)}`, inLanguage: t.lang, publisher },
          {
            "@type": "WebApplication",
            name: "Simamia Chombo",
            url: APP_URL,
            description: t("App ya mabosi wanaotoa pikipiki, bajaji na guta kwa mikataba ya malipo ya awamu."),
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            inLanguage: "sw",
            offers: { "@type": "AggregateOffer", lowPrice: PRICE_TIERS[0].price, highPrice: PRICE_TIERS[PRICE_TIERS.length - 1].price, offerCount: PRICE_TIERS.length, priceCurrency: "TZS", url: `${SITE_URL}${localPath("/bei", t.lang)}` },
            publisher,
          },
        ],
      }}
    />
  );
}

/** Feature pages: the path Google can show in place of the URL. */
export async function FeatureBreadcrumbs({ href }: { href: (typeof FEATURE_LINKS)[number]["href"] }) {
  const t = await getT();
  const items = [
    { name: "Simamia Chombo", path: "/" },
    { name: t("Huduma"), path: "/huduma" },
    { name: t(FEATURE_LINKS.find((l) => l.href === href)!.label), path: href },
  ];
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: `${SITE_URL}${localPath(x.path, t.lang)}` })),
      }}
    />
  );
}
