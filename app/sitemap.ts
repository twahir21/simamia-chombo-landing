import type { MetadataRoute } from "next";
import { FEATURE_LINKS, NAV_LINKS } from "./_components/ui";

const PATHS = [
  "/",
  "/huduma",
  ...FEATURE_LINKS.map((l) => l.href),
  ...NAV_LINKS.map((l) => l.href),
  "/mawasiliano",
  "/masharti",
  "/faragha",
  "/kurudishiwa-pesa",
  "/futa-akaunti",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `https://chombo.simamia.co.tz${path === "/" ? "" : path}` }));
}
