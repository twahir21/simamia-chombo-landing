import { MONTH_PRICE } from "./pricing-data";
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
export function HomeJsonLd() {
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
          { "@type": "WebSite", name: "Simamia Chombo", url: `${SITE_URL}/`, inLanguage: "sw", publisher },
          {
            "@type": "WebApplication",
            name: "Simamia Chombo",
            url: APP_URL,
            description: "App ya mabosi wanaotoa pikipiki, bajaji na guta kwa mikataba ya malipo ya awamu.",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            inLanguage: "sw",
            offers: { "@type": "Offer", price: MONTH_PRICE, priceCurrency: "TZS", url: `${SITE_URL}/bei` },
            publisher,
          },
        ],
      }}
    />
  );
}

/** Feature pages: the path Google can show in place of the URL. */
export function FeatureBreadcrumbs({ href }: { href: (typeof FEATURE_LINKS)[number]["href"] }) {
  const items = [
    { name: "Simamia Chombo", path: "/" },
    { name: "Huduma", path: "/huduma" },
    { name: FEATURE_LINKS.find((l) => l.href === href)!.label, path: href },
  ];
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: `${SITE_URL}${x.path}` })),
      }}
    />
  );
}
