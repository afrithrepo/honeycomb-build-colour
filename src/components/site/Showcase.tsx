import { useState } from "react";
import { construction, paints } from "@/config/site";
import { selectEnquiry } from "./enquiry-bus";

/** Combined portfolio: construction projects and paint products, switched with tabs. */
export function Showcase() {
  const [tab, setTab] = useState<"projects" | "products">("projects");
  return (
    <section className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">Showcase</p>
            <h2 className="mt-3 text-3xl font-black text-hc-black sm:text-4xl">Projects & products</h2>
          </div>
          <div role="tablist" aria-label="Showcase" className="inline-flex w-fit rounded-full border border-border bg-background p-1">
            <button role="tab" aria-selected={tab === "projects"} onClick={() => setTab("projects")} className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${tab === "projects" ? "bg-hc-black text-hc-yellow" : "text-muted-foreground"}`}>Construction projects</button>
            <button role="tab" aria-selected={tab === "products"} onClick={() => setTab("products")} className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${tab === "products" ? "bg-mp-blue text-mp-cream" : "text-muted-foreground"}`}>Paint products</button>
          </div>
        </div>

        <div role="tabpanel" className="mt-10 grid gap-6 md:grid-cols-3">
          {tab === "projects"
            ? construction.projects.map((p, i) => (
                <article key={i} className="overflow-hidden rounded-2xl bg-hc-black text-hc-white">
                  <img src={p.image} alt={`${p.category} project`} width={1024} height={768} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <div className="p-5">
                    <div className="flex justify-between gap-3 text-xs font-bold uppercase tracking-widest"><span className="text-hc-yellow">{p.category}</span><span className="text-hc-white/50">{p.location}</span></div>
                    <h3 className="mt-2 text-lg font-extrabold">{p.title}</h3>
                    <p className="mt-1 text-sm text-hc-white/65">{p.description}</p>
                  </div>
                </article>
              ))
            : paints.products.map((p, i) => (
                <article key={i} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background">
                  <img src={p.image} alt={p.name} width={1024} height={768} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex justify-between gap-3 text-xs font-bold uppercase tracking-widest"><span className="text-mp-red">{p.category}</span><span className="text-muted-foreground">{p.brand}</span></div>
                    <h3 className="mt-2 text-lg font-extrabold text-mp-blue">{p.name}</h3>
                    <p className="mt-1 flex-1 text-sm text-muted-foreground">{p.description}</p>
                    <a href="#contact" onClick={() => selectEnquiry("paints", p.category)} className="mt-4 inline-flex w-fit rounded-full border border-mp-blue px-4 py-2 text-sm font-bold text-mp-blue transition-colors hover:bg-mp-blue hover:text-mp-cream">Enquire</a>
                  </div>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}
