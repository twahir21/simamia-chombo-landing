import type { MetadataRoute } from "next";
import { FEATURE_LINKS, MORE_LINKS, NAV_LINKS, SITE_URL } from "./_components/ui";
import { localPath, type Lang } from "./_i18n/translate";

const PATHS = [
  "/",
  "/huduma",
  ...FEATURE_LINKS.map((l) => l.href),
  ...NAV_LINKS.map((l) => l.href),
  ...MORE_LINKS.map((l) => l.href),
  "/msaada",
  "/mawasiliano",
  "/sera-na-sheria",
  "/masharti",
  "/faragha",
  "/kurudishiwa-pesa",
  "/futa-akaunti",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string, lang: Lang) => `${SITE_URL}${localPath(path, lang).replace(/^\/$/, "")}`;
  return PATHS.flatMap((path) => {
    const languages = { sw: url(path, "sw"), en: url(path, "en"), "x-default": url(path, "sw") };
    return (["sw", "en"] as const).map((lang) => ({ url: url(path, lang), alternates: { languages } }));
  });
}
