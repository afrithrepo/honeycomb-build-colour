import { ArrowRight } from "lucide-react";
import { paints } from "@/config/site";
import { getIcon } from "./icons";
import { HexLogo } from "./HexLogo";
import { WhatsAppButton } from "./WhatsAppButton";
import { selectEnquiry } from "./enquiry-bus";

const swatchBg: Record<string, string> = { "mp-blue": "bg-mp-blue", "mp-yellow": "bg-mp-yellow", "mp-red": "bg-mp-red" };

export function PaintsSection() {
  return (
    <section id="paints" className="relative bg-mp-cream text-mp-charcoal hex-pattern-light">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:pb-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <HexLogo variant="paints" className="h-10 w-10" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-mp-red">Paints & Materials</span>
            </div>
            <h2 className="mt-5 text-4xl font-black uppercase text-mp-blue sm:text-5xl">{paints.name}</h2>
            <p className="mt-4 text-xl font-semibold">{paints.tagline}</p>
            <p className="mt-4 text-lg text-mp-charcoal/70">{paints.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" onClick={() => selectEnquiry("paints")} className="inline-flex items-center gap-2 rounded-full bg-mp-blue px-5 py-3 text-sm font-bold text-mp-cream transition-transform hover:-translate-y-0.5">
                Enquire About Products <ArrowRight className="h-4 w-4" />
              </a>
              <WhatsAppButton kind="paints" className="border border-mp-blue/30 text-mp-blue" />
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-2xl bg-mp-yellow" />
            <img src={paints.heroImage} alt="Paint cans and colour swatches" width={1280} height={960} loading="lazy" className="relative aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
          </div>
        </div>

        <h3 className="mt-20 text-2xl font-black uppercase text-mp-blue sm:text-3xl">Product categories</h3>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {paints.categories.map((c) => {
            const Icon = getIcon(c.icon);
            return (
              <article key={c.title} className="group overflow-hidden rounded-2xl border border-mp-blue/10 bg-background transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className={`h-2 ${swatchBg[c.swatch] ?? "bg-mp-blue"} transition-all group-hover:h-3`} />
                <div className="p-5">
                  <Icon className="h-6 w-6 text-mp-blue" />
                  <h4 className="mt-4 font-display font-extrabold leading-snug">{c.title}</h4>
                </div>
              </article>
            );
          })}
          <a href="#contact" onClick={() => selectEnquiry("paints")} className="flex flex-col justify-between rounded-2xl bg-mp-blue p-5 text-mp-cream">
            <span className="font-display font-extrabold">Can't find it?</span>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold">Ask us <ArrowRight className="h-4 w-4" /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
