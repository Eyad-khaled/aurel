/**
 * Abstract survey-plan graphic standing in for a map: a fine grid, contour
 * rings and a marker at the property's coordinates. No third-party map tiles.
 */
export function CoordinateMap({ coordinates, label }: { coordinates: string; label: string }) {
  return (
    <div className="relative aspect-square w-full overflow-hidden border border-ivory/12 bg-coal">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <pattern id="grid-sm" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="rgb(244 241 234 / 0.05)" strokeWidth="1" />
          </pattern>
          <pattern id="grid-lg" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M100 0H0V100" fill="none" stroke="rgb(244 241 234 / 0.1)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="400" fill="url(#grid-sm)" />
        <rect width="400" height="400" fill="url(#grid-lg)" />
        {[40, 80, 125, 175].map((r, i) => (
          <ellipse
            key={r}
            cx="200"
            cy="200"
            rx={r * 1.15}
            ry={r}
            fill="none"
            stroke="rgb(157 132 101 / 0.35)"
            strokeWidth="1"
            strokeDasharray={i % 2 ? "3 5" : undefined}
            transform={`rotate(${-12 + i * 6} 200 200)`}
          />
        ))}
        <path d="M0 270 C 90 250, 150 300, 230 280 S 360 230, 400 250" fill="none" stroke="rgb(244 241 234 / 0.18)" strokeWidth="1" />
        <line x1="200" y1="0" x2="200" y2="400" stroke="rgb(185 161 127 / 0.4)" strokeWidth="1" />
        <line x1="0" y1="200" x2="400" y2="200" stroke="rgb(185 161 127 / 0.4)" strokeWidth="1" />
        <circle cx="200" cy="200" r="22" fill="rgb(157 132 101 / 0.15)">
          <animate attributeName="r" values="10;34;10" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;0;0.8" dur="3.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="200" cy="200" r="5" fill="#b9a17f" />
      </svg>
      <div className="absolute top-4 left-4">
        <p className="label-mono text-ivory">{label}</p>
        <p className="label-mono mt-1 tabular-nums text-bronze-light">{coordinates}</p>
      </div>
      <p className="label-mono absolute right-4 bottom-4 text-ivory/40">N ↑ · Not to scale</p>
    </div>
  );
}
