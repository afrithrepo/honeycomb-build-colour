import { about, construction, paints } from "@/config/site";
import { HexLogo } from "./HexLogo";

export function BusinessIntroduction() {
  return (
    <section id="about" className="border-y border-border bg-secondary/50">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">About us</p>
          <h2 className="mt-3 text-3xl font-black text-hc-black sm:text-4xl">{about.heading}</h2>
          <p className="mt-5 text-lg text-muted-foreground">{about.description}</p>
          <p className="mt-4 text-sm text-muted-foreground">{about.note}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-hc-black p-6 text-hc-white">
            <HexLogo variant="construction" className="h-10 w-10" />
            <h3 className="mt-5 text-lg font-extrabold uppercase">{construction.name}</h3>
            <p className="mt-2 text-sm text-hc-white/70">Construction & engineering services</p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-6">
            <HexLogo variant="paints" className="h-10 w-10" />
            <h3 className="mt-5 text-lg font-extrabold uppercase text-mp-blue">{paints.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">Paints, materials & related products</p>
          </div>
        </div>
      </div>
    </section>
  );
}
