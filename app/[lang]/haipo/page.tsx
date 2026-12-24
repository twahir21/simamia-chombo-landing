import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getT } from "../../_i18n/server";

// This page always throws notFound(), so the dev check for instant navigation can never render it.
export const instant = false;

// Here and not in not-found.tsx: production builds ignore the metadata of a nested not-found file.
export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Ukurasa haupo") };
}

/**
 * Unknown addresses are rewritten here (next.config.ts), so the 404 page keeps the site
 * layout and the right language, and is still prerendered with a 404 status.
 */
export default function UnknownPage() {
  notFound();
}
