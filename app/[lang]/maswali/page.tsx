import type { Metadata } from "next";
import { FinalCta } from "../_components/closing";
import { Faq } from "../_components/faq";
import { PageHero } from "../_components/page-hero";
import { PageShell } from "../_components/page-shell";

export const metadata: Metadata = {
  title: "Maswali kuhusu bei, malipo na usalama",
  description: "Majibu kuhusu bei, malipo, wafanyakazi, usalama wa data na matumizi ya Simamia Chombo bila intaneti.",
  alternates: { canonical: "/maswali" },
};

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero title="Maswali kabla ya kuanza" lead="Majibu yanaeleza app ilivyo leo, pamoja na vitu ambavyo bado haifanyi." />
      <Faq />
      <FinalCta />
    </PageShell>
  );
}
