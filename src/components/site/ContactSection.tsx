import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Loader2, Phone, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { enquirySchema } from "@/lib/enquiry-schema";
import { construction, contact, paints, type BusinessKey } from "@/config/site";
import { ENQUIRY_EVENT } from "./enquiry-bus";
import { WhatsAppButton } from "./WhatsAppButton";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; message: string };

const inputCls = "w-full rounded-lg border border-input bg-background px-4 py-3 text-base outline-hidden transition focus:border-foreground focus:ring-2 focus:ring-ring/40";

export function ContactSection() {
  const [type, setType] = useState<BusinessKey | "">("");
  const [product, setProduct] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    const handler = (e: Event) => {
      const d = (e as CustomEvent<{ kind: BusinessKey; product?: string }>).detail;
      setType(d.kind);
      if (d.product) setProduct(d.product);
    };
    window.addEventListener(ENQUIRY_EVENT, handler);
    return () => window.removeEventListener(ENQUIRY_EVENT, handler);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = enquirySchema.safeParse({ ...raw, enquiry_type: type });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!errs[key]) errs[key] = issue.message;
      }
      setErrors(errs);
      setStatus({ kind: "idle" });
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    const d = parsed.data;
    const clean = (v?: string) => (v ? v : null);
    const { error } = await supabase.from("enquiries").insert({
      enquiry_type: d.enquiry_type,
      full_name: d.full_name,
      mobile: d.mobile,
      email: clean(d.email),
      message: d.message,
      project_type: d.enquiry_type === "construction" ? clean(d.project_type) : null,
      project_location: d.enquiry_type === "construction" ? clean(d.project_location) : null,
      product_category: d.enquiry_type === "paints" ? clean(d.product_category) : null,
      quantity: d.enquiry_type === "paints" ? clean(d.quantity) : null,
    });
    if (error) {
      setStatus({ kind: "error", message: "We couldn't send your enquiry right now. Please try again or message us on WhatsApp." });
      return;
    }
    form.reset();
    setProduct("");
    setStatus({ kind: "success" });
  }

  const err = (k: string) => errors[k] ? <p className="mt-1 text-sm text-destructive">{errors[k]}</p> : null;

  return (
    <section id="contact" className="bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">Contact</p>
          <h2 className="mt-3 text-3xl font-black text-hc-black sm:text-4xl">Let's talk about what you need</h2>
          <p className="mt-4 text-lg text-muted-foreground">Choose the business you'd like to reach and send us a message, or chat with us on WhatsApp.</p>
          <div className="mt-8 space-y-4">
            <div className="rounded-2xl bg-hc-black p-6 text-hc-white">
              <p className="font-display font-extrabold uppercase">{construction.name}</p>
              <p className="mt-1 text-sm text-hc-white/60">{construction.address}</p>
              <WhatsAppButton kind="construction" label="WhatsApp Construction" className="mt-4 bg-hc-yellow text-hc-black" />
            </div>
            <div className="rounded-2xl border border-mp-blue/15 bg-mp-cream p-6">
              <p className="font-display font-extrabold uppercase text-mp-blue">{paints.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{paints.address}</p>
              <WhatsAppButton kind="paints" label="WhatsApp Paints" className="mt-4 bg-mp-blue text-mp-cream" />
            </div>
            <div className="flex flex-col gap-2 pt-2 text-sm text-muted-foreground">
              <a href={contact.phoneHref} className="inline-flex items-center gap-2"><Phone className="h-4 w-4" /> {contact.phoneDisplay}</a>
              <a href={contact.emailHref} className="inline-flex items-center gap-2"><Mail className="h-4 w-4" /> {contact.email}</a>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <fieldset>
            <legend className="mb-3 text-sm font-bold">Enquiry type *</legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button type="button" aria-pressed={type === "construction"} onClick={() => setType("construction")} className={`rounded-xl border-2 p-4 text-left transition ${type === "construction" ? "border-hc-yellow bg-hc-black text-hc-white" : "border-border hover:border-hc-black"}`}>
                <span className="block font-display font-extrabold">Construction Enquiry</span>
                <span className={`text-xs ${type === "construction" ? "text-hc-yellow" : "text-muted-foreground"}`}>{construction.name}</span>
              </button>
              <button type="button" aria-pressed={type === "paints"} onClick={() => setType("paints")} className={`rounded-xl border-2 p-4 text-left transition ${type === "paints" ? "border-mp-blue bg-mp-blue text-mp-cream" : "border-border hover:border-mp-blue"}`}>
                <span className="block font-display font-extrabold">Paints & Chemicals Enquiry</span>
                <span className={`text-xs ${type === "paints" ? "text-mp-yellow" : "text-muted-foreground"}`}>{paints.name}</span>
              </button>
            </div>
            {err("enquiry_type")}
          </fieldset>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="full_name" className="mb-1.5 block text-sm font-bold">Full Name *</label>
              <input id="full_name" name="full_name" autoComplete="name" maxLength={100} className={inputCls} />
              {err("full_name")}
            </div>
            <div>
              <label htmlFor="mobile" className="mb-1.5 block text-sm font-bold">Mobile Number *</label>
              <input id="mobile" name="mobile" type="tel" autoComplete="tel" maxLength={20} className={inputCls} />
              {err("mobile")}
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-bold">Email Address (optional)</label>
              <input id="email" name="email" type="email" autoComplete="email" maxLength={255} className={inputCls} />
              {err("email")}
            </div>
            {type === "construction" && (
              <>
                <div>
                  <label htmlFor="project_type" className="mb-1.5 block text-sm font-bold">Project Type (optional)</label>
                  <select id="project_type" name="project_type" className={inputCls} defaultValue="">
                    <option value="">Select…</option>
                    {construction.services.map((s) => <option key={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="project_location" className="mb-1.5 block text-sm font-bold">Project Location (optional)</label>
                  <input id="project_location" name="project_location" maxLength={150} className={inputCls} />
                </div>
              </>
            )}
            {type === "paints" && (
              <>
                <div>
                  <label htmlFor="product_category" className="mb-1.5 block text-sm font-bold">Product / Category (optional)</label>
                  <select id="product_category" name="product_category" className={inputCls} value={product} onChange={(e) => setProduct(e.target.value)}>
                    <option value="">Select…</option>
                    {paints.categories.map((c) => <option key={c.title}>{c.title}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="quantity" className="mb-1.5 block text-sm font-bold">Quantity or Requirement (optional)</label>
                  <input id="quantity" name="quantity" maxLength={150} className={inputCls} />
                </div>
              </>
            )}
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-1.5 block text-sm font-bold">Message *</label>
              <textarea id="message" name="message" rows={4} maxLength={1000} className={inputCls} />
              {err("message")}
            </div>
          </div>

          {status.kind === "success" && (
            <p role="status" className="mt-5 flex items-start gap-2 rounded-lg bg-secondary p-3 text-sm font-semibold"><CheckCircle2 className="h-5 w-5 shrink-0 text-mp-blue" /> Thank you! Your enquiry has been received and we'll get back to you soon.</p>
          )}
          {status.kind === "error" && (
            <p role="alert" className="mt-5 flex items-start gap-2 rounded-lg bg-destructive/10 p-3 text-sm font-semibold text-destructive"><AlertCircle className="h-5 w-5 shrink-0" /> {status.message}</p>
          )}

          <button type="submit" disabled={status.kind === "sending"} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-hc-black px-6 py-4 font-bold text-hc-white transition hover:-translate-y-0.5 disabled:opacity-60">
            {status.kind === "sending" && <Loader2 className="h-4 w-4 animate-spin" />} Send Enquiry
          </button>
        </form>
      </div>
    </section>
  );
}
