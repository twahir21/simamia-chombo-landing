import { Cta } from "./_components/motion-ui";
import { VehicleArt } from "./_components/vehicle-art";

export default function NotFound() {
  return (
    <section className="bg-brand-light pb-24 pt-32">
      <div className="mx-auto grid grid-cols-1 max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-[2.6rem] leading-[1.06] text-balance sm:text-6xl">Barabara hii haina mwisho</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/75">Ukurasa unaoutafuta haupo au umehamishwa.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Cta href="/">Rudi mwanzo</Cta>
            <Cta href="/huduma" variant="secondary">Ona huduma</Cta>
          </div>
        </div>
        <VehicleArt kind="Bajaji" line className="mx-auto max-w-md text-brand-dark" />
      </div>
    </section>
  );
}
