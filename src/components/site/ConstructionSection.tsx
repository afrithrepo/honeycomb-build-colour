import { ArrowRight } from "lucide-react";
import { construction } from "@/config/site";
import { getIcon } from "./icons";
import { HexLogo } from "./HexLogo";
import { WhatsAppButton } from "./WhatsAppButton";
import { selectEnquiry } from "./enquiry-bus";

export function ConstructionSection() {
  return (
    <section id="construction" className="relative bg-hc-black text-hc-white hex-pattern-dark">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <HexLogo variant="construction" className="h-10 w-10" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-hc-yellow">Construction & Engineering</span>
            </div>
            <h2 className="mt-5 text-4xl font-black uppercase sm:text-5xl">{construction.name}</h2>
            <p className="mt-4 text-xl font-semibold text-hc-yellow">{construction.tagline}</p>
          </div>
          <p className="text-lg text-hc-white/70">{construction.description}</p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-hc-grey bg-hc-grey sm:grid-cols-2 lg:grid-cols-3">
          {construction.services.map((s) => {
            const Icon = getIcon(s.icon);
            return (
              <article key={s.title} className="group bg-hc-ink p-7 transition-colors hover:bg-hc-black">
                <span className="hex-clip flex h-12 w-12 items-center justify-center bg-hc-yellow text-hc-black transition-transform group-hover:rotate-12">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-extrabold uppercase">{s.title}</h3>
                <p className="mt-2 text-sm text-hc-white/65">{s.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h3 className="text-2xl font-black uppercase sm:text-3xl">Project showcase</h3>
            <p className="mt-2 text-sm text-hc-white/60">Sample cards — real projects will be added soon.</p>
          </div>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {construction.projects.map((p, i) => (
            <figure key={i} className="group overflow-hidden rounded-2xl border border-hc-grey bg-hc-ink">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.image} alt={`${p.category} construction project`} width={1024} height={768} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <figcaption className="p-5">
                <span className="text-xs font-bold uppercase tracking-widest text-hc-yellow">{p.category}</span>
                <p className="mt-1 font-bold">{p.title}</p>
                <p className="text-sm text-hc-white/55">{p.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start gap-6 rounded-2xl border-2 border-hc-yellow p-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xl font-extrabold uppercase sm:text-2xl">Have a project in mind?</p>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" onClick={() => selectEnquiry("construction")} className="inline-flex items-center gap-2 rounded-full bg-hc-yellow px-5 py-3 text-sm font-bold text-hc-black transition-transform hover:-translate-y-0.5">
              Discuss Your Construction Project <ArrowRight className="h-4 w-4" />
            </a>
            <WhatsAppButton kind="construction" className="border border-hc-white/30 text-hc-white" />
          </div>
        </div>
      </div>
    </section>
  );
}
