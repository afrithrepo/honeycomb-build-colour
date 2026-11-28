import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { HexLogo } from "./HexLogo";

const links = [
  { href: "#home", label: "Home" },
  { href: "#construction", label: "Construction" },
  { href: "#paints", label: "Paints & Chemicals" },
  { href: "#about", label: "About Us" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors ${scrolled ? "border-border bg-background/90 backdrop-blur-md" : "border-transparent bg-background"}`}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20">
        <a href="#home" className="flex min-w-0 items-center gap-3">
          <HexLogo className="h-9 w-9 shrink-0 lg:h-10 lg:w-10" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-sm font-extrabold uppercase tracking-wide text-hc-black">Honey Comb Construction</span>
            <span className="block truncate text-xs font-semibold text-mp-blue">& Manavai Paints & Chemicals</span>
          </span>
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-md px-3 py-2 text-sm font-semibold text-foreground/75 transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="ml-3 inline-flex items-center rounded-full bg-hc-black px-5 py-2.5 text-sm font-bold text-hc-white transition-transform hover:-translate-y-0.5">
            Get in Touch
          </a>
        </div>
        <button type="button" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-border bg-background px-4 pb-6 pt-2 lg:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-md px-2 py-3 text-base font-semibold">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-3 flex justify-center rounded-full bg-hc-black px-5 py-3 font-bold text-hc-white">
            Get in Touch
          </a>
        </div>
      )}
    </header>
  );
}
