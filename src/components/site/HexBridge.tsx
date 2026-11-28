/** Geometric transition from the dark construction section into the bright paint section. */
export function HexBridge() {
  const hex = "M30 2 L56 17 L56 47 L30 62 L4 47 L4 17 Z";
  return (
    <div aria-hidden="true" className="relative h-32 overflow-hidden bg-mp-cream sm:h-40">
      <svg viewBox="0 0 1200 160" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M0 0 H1200 V40 L1100 80 L1000 40 L900 80 L800 40 L700 80 L600 40 L500 80 L400 40 L300 80 L200 40 L100 80 L0 40 Z" fill="var(--hc-black)" />
      </svg>
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/4 items-center gap-2">
        <svg viewBox="0 0 60 64" className="h-12 w-12"><path d={hex} fill="var(--hc-black)" stroke="var(--hc-yellow)" strokeWidth="4" /></svg>
        <svg viewBox="0 0 60 64" className="h-12 w-12"><path d={hex} fill="var(--mp-blue)" /></svg>
        <svg viewBox="0 0 60 64" className="h-12 w-12"><path d={hex} fill="var(--mp-yellow)" /></svg>
        <svg viewBox="0 0 60 64" className="h-12 w-12"><path d={hex} fill="var(--mp-red)" /></svg>
      </div>
    </div>
  );
}
