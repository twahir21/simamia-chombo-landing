import type { Metadata } from "next";
import { FinalCta } from "./_components/closing";
import { DemoInvite } from "./_components/demo-invite";
import { FeatureIndex } from "./_components/feature-index";
import { Hero } from "./_components/hero";
import { HomeJsonLd } from "./_components/json-ld";
import { Journey } from "./_components/journey";
import { NotebookScene } from "./_components/notebook-scene";
import { PageShell } from "./_components/page-shell";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <PageShell>
      <HomeJsonLd />
      <Hero />
      <NotebookScene />
      <Journey />
      <FeatureIndex />
      <DemoInvite />
      <FinalCta />
    </PageShell>
  );
}
