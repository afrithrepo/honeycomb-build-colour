const HEX = "M30 2 L56 17 L56 47 L30 62 L4 47 L4 17 Z";

type Variant = "construction" | "paints" | "duo";

/** The shared three-hexagon mark, drawn in each brand's own colours. */
export function HexLogo({ variant = "duo", className = "h-10 w-10" }: { variant?: Variant; className?: string }) {
  if (variant === "construction") {
    return (
      <svg viewBox="0 0 120 112" className={className} aria-hidden="true">
        {[[0, 0], [60, 0], [30, 50]].map(([x, y], i) => (
          <path key={i} d={HEX} transform={`translate(${x} ${y})`} fill="none" stroke="var(--hc-yellow)" strokeWidth="6" strokeLinejoin="round" />
        ))}
      </svg>
    );
  }
  if (variant === "paints") {
    const fills = ["var(--mp-blue)", "var(--mp-yellow)", "var(--mp-red)"];
    return (
      <svg viewBox="0 0 120 112" className={className} aria-hidden="true">
        {[[0, 0], [60, 0], [30, 50]].map(([x, y], i) => (
          <path key={i} d={HEX} transform={`translate(${x} ${y})`} fill={fills[i]} stroke="var(--mp-cream)" strokeWidth="3" />
        ))}
      </svg>
    );
  }
  // duo: construction outline on the left, paint fills right/bottom — the shared identity
  return (
    <svg viewBox="0 0 120 112" className={className} aria-hidden="true">
      <path d={HEX} fill="var(--hc-black)" stroke="var(--hc-yellow)" strokeWidth="5" strokeLinejoin="round" />
      <path d={HEX} transform="translate(60 0)" fill="var(--mp-blue)" />
      <path d={HEX} transform="translate(30 50)" fill="var(--mp-red)" stroke="var(--background)" strokeWidth="3" />
    </svg>
  );
}
