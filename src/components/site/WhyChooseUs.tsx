import { values } from "@/config/site";
import { getIcon } from "./icons";

export function WhyChooseUs() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">Why choose us</p>
          <h2 className="mt-3 text-3xl font-black text-hc-black sm:text-4xl">Values shared by both businesses</h2>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((v, i) => {
            const Icon = getIcon(v.icon);
            const tone = ["bg-hc-yellow text-hc-black", "bg-mp-blue text-mp-cream", "bg-hc-black text-hc-yellow", "bg-mp-red text-mp-cream", "bg-mp-yellow text-mp-charcoal"][i % 5];
            return (
              <div key={v.title} className="text-center sm:text-left">
                <span className={`hex-clip mx-auto flex h-14 w-14 items-center justify-center sm:mx-0 ${tone}`}><Icon className="h-6 w-6" /></span>
                <h3 className="mt-4 text-base font-extrabold">{v.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
