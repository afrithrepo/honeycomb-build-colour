import { Facebook, Instagram, Youtube } from "lucide-react";
import { construction, contact, paints, whatsappLink } from "@/config/site";
import { HexLogo } from "./HexLogo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-hc-black text-hc-white">
      <div className="flex h-1.5"><span className="flex-1 bg-hc-yellow" /><span className="flex-1 bg-mp-blue" /><span className="flex-1 bg-mp-yellow" /><span className="flex-1 bg-mp-red" /></div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <HexLogo className="h-12 w-12" />
          <p className="mt-4 text-sm text-hc-white/60">Two specialised businesses sharing one commitment to quality.</p>
          <div className="mt-5 flex gap-3">
            {[{ href: contact.social.facebook, Icon: Facebook, label: "Facebook" }, { href: contact.social.instagram, Icon: Instagram, label: "Instagram" }, { href: contact.social.youtube, Icon: Youtube, label: "YouTube" }].map(({ href, Icon, label }) => (
              <a key={label} href={href} aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-hc-white/20 transition-colors hover:border-hc-yellow hover:text-hc-yellow"><Icon className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase text-hc-yellow"><HexLogo variant="construction" className="h-5 w-5" /> {construction.name}</h3>
          <p className="mt-3 text-sm text-hc-white/60">{construction.address}</p>
          <a href={whatsappLink("construction")} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold underline-offset-4 hover:underline">WhatsApp Construction</a>
        </div>
        <div>
          <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase text-mp-yellow"><HexLogo variant="paints" className="h-5 w-5" /> {paints.name}</h3>
          <p className="mt-3 text-sm text-hc-white/60">{paints.address}</p>
          <a href={whatsappLink("paints")} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold underline-offset-4 hover:underline">WhatsApp Paints</a>
        </div>
        <div>
          <h3 className="text-sm font-extrabold uppercase">Quick links</h3>
          <ul className="mt-3 space-y-2 text-sm text-hc-white/70">
            {[["#home", "Home"], ["#construction", "Construction"], ["#paints", "Paints & Chemicals"], ["#about", "About Us"], ["#contact", "Contact"]].map(([h, l]) => <li key={h}><a href={h} className="hover:text-hc-white">{l}</a></li>)}
          </ul>
          <p className="mt-5 text-sm text-hc-white/60"><a href={contact.phoneHref}>{contact.phoneDisplay}</a><br /><a href={contact.emailHref}>{contact.email}</a></p>
        </div>
      </div>
      <div className="border-t border-hc-white/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs text-hc-white/50 sm:px-6">© {year} {construction.name} · {paints.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
