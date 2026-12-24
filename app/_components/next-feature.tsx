import { getT } from "../_i18n/server";
import Link from "../_i18n/link";
import { FEATURES } from "./features-data";
import { Icon } from "./ui";
import { VehicleArt } from "./vehicle-art";

/** End of a feature page: the road goes on to the next one. */
export async function NextFeature({ after }: { after: (typeof FEATURES)[number]["href"] }) {
  const t = await getT();
  const next = FEATURES[(FEATURES.findIndex((f) => f.href === after) + 1) % FEATURES.length];
  return (
    <Link href={next.href} className="group relative block overflow-clip bg-night text-white">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-6 px-5 pb-20 pt-16 sm:pb-24 sm:pt-20">
        <div>
          <p className="text-white/70">{t("Endelea na")}</p>
          <p className="mt-1 font-display text-[2.1rem] leading-tight sm:text-5xl">{t(next.title)}</p>
        </div>
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-night transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
          <Icon.Arrow className="size-5" />
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-9 bg-[#223d38]" aria-hidden="true">
        <div className="absolute inset-x-0 top-1/2 h-1 bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.5)_0_40px,transparent_40px_80px)]" />
      </div>
      <div
        className="absolute bottom-4 left-5 w-24 transition-transform duration-[1400ms] ease-[cubic-bezier(0.3,0,0.2,1)] [--va-body:var(--color-brand-mint)] [--va-dark:#050f0d] group-hover:translate-x-[45vw] group-focus-visible:translate-x-[45vw] sm:left-[max(1.25rem,calc(50vw-36rem+1.25rem))]"
        aria-hidden="true"
      >
        <VehicleArt kind="Bajaji" />
      </div>
    </Link>
  );
}
