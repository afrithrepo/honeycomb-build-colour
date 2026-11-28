import { ArrowRight } from "lucide-react";
import { construction, paints } from "@/config/site";
import { HexLogo } from "./HexLogo";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:pb-20 lg:pt-16">
        <div className="mx-auto max-w-3xl text-center animate-rise">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
            <span className="h-2 w-2 rotate-45 bg-hc-yellow" /> Two businesses · One identity <span className="h-2 w-2 rotate-45 bg-mp-blue" />
          </p>
          <h1 className="text-4xl font-black uppercase leading-[1.02] text-hc-black sm:text-5xl lg:text-6xl">
            Building spaces.<br />
            <span className="bg-linear-to-r from-mp-blue via-mp-red to-mp-yellow bg-clip-text text-transparent">Bringing colours to life.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            From construction and engineering to quality paints and materials, discover two specialised businesses united by a commitment to quality and reliability.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:gap-6">
          {/* Construction panel */}
          <a href="#construction" className="group relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl border-2 border-hc-yellow/70 bg-hc-black p-7 text-hc-white transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl sm:p-9 lg:min-h-[480px] animate-rise" style={{ animationDelay: "120ms" }}>
            <img src={construction.heroImage} alt="Building under construction with a tower crane at dusk" width={1280} height={960} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-hc-black via-hc-black/75 to-hc-black/10" />
            <HexLogo variant="construction" className="absolute right-6 top-6 h-14 w-14 sm:h-16 sm:w-16" />
            <span className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-hc-yellow">Construction & Engineering</span>
            <h2 className="text-3xl font-black uppercase sm:text-4xl">{construction.name}</h2>
            <p className="mt-3 max-w-md text-hc-white/80">{construction.shortTagline}</p>
            <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-hc-yellow px-5 py-3 text-sm font-bold text-hc-black">
              Explore Construction <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </a>

          {/* Paints panel */}
          <a href="#paints" className="group relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl border-2 border-mp-blue/15 bg-mp-cream p-7 text-mp-charcoal transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl sm:p-9 lg:min-h-[480px] animate-rise" style={{ animationDelay: "240ms" }}>
            <img src={paints.heroImage} alt="Open cans of blue, yellow, red and white paint with colour swatch cards" width={1280} height={960} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-mp-cream via-mp-cream/85 to-mp-cream/0" />
            <div className="absolute inset-x-0 top-0 flex h-1.5"><span className="flex-1 bg-mp-blue" /><span className="flex-1 bg-mp-yellow" /><span className="flex-1 bg-mp-red" /></div>
            <HexLogo variant="paints" className="absolute right-6 top-6 h-14 w-14 drop-shadow sm:h-16 sm:w-16" />
            <span className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-mp-red">Paints & Materials</span>
            <h2 className="text-3xl font-black uppercase text-mp-blue sm:text-4xl">{paints.name}</h2>
            <p className="mt-3 max-w-md text-mp-charcoal/80">{paints.shortTagline}</p>
            <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-mp-blue px-5 py-3 text-sm font-bold text-mp-cream">
              Explore Paints <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
