/**
 * Vantra intro splash. Server markup + CSS/SVG animation (styles/splash.css),
 * so it adds no JavaScript bundle. Hidden by default; the inline head script
 * (lib/theme.ts) shows it once per browser session, never with reduced motion,
 * and removes it after ~3 s, on click, or on Escape.
 *
 * Choreography: the orbit ring draws → three module nodes (Sales, Stock,
 * Books) light up and connect to the centre → the tile scales in → the V's
 * arms draw and meet at the hub → a sheen crosses the mark → the wordmark
 * rises with a shimmer and the progress bar fills.
 */
export function Splash() {
  return (
    <div className="vt-splash" data-splash role="status" aria-live="polite" aria-label="Loading Vantra ERP">
      <div className="vt-splash__grid" aria-hidden="true" />
      <div className="vt-splash__light" aria-hidden="true" />

      <div className="vt-splash__inner">
        <div className="vt-splash__stage">
          <div className="vt-splash__glow" aria-hidden="true" />

          <svg className="vt-splash__art" viewBox="0 0 400 400" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="vtRing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#6366f1" />
                <stop offset="0.5" stopColor="#8b5cf6" stopOpacity="0.35" />
                <stop offset="1" stopColor="#38bdf8" />
              </linearGradient>
              <linearGradient id="vtTile" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#4f46e5" />
                <stop offset="0.55" stopColor="#7c3aed" />
                <stop offset="1" stopColor="#0ea5e9" />
              </linearGradient>
              <linearGradient id="vtGloss" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
                <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="vtSheen" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="64" y2="0">
                <stop offset="0.36" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
                <stop offset="0.64" stopColor="#fff" stopOpacity="0" />
                <animateTransform attributeName="gradientTransform" type="translate" values="-64 0; 64 0; 64 0" keyTimes="0; 0.5; 1" dur="2.6s" begin="1.9s" repeatCount="indefinite" />
              </linearGradient>
            </defs>

            {/* Slowly turning lattice behind everything. */}
            <g className="vt-splash__lattice">
              <circle cx="200" cy="200" r="178" />
              <circle cx="200" cy="200" r="122" strokeDasharray="2 7" />
              <path d="M200 22 V378 M22 200 H378" />
            </g>

            <circle className="vt-splash__ring" cx="200" cy="200" r="150" stroke="url(#vtRing)" pathLength={1} />

            {/* Connectors from the three module nodes to the centre. */}
            <g className="vt-splash__links" strokeLinecap="round">
              <path className="vt-splash__link" d="M200 50 L200 128" pathLength={1} />
              <path className="vt-splash__link" d="M70.1 275 L137.6 236" pathLength={1} />
              <path className="vt-splash__link" d="M329.9 275 L262.4 236" pathLength={1} />
            </g>

            {/* Module nodes on the ring: Sales (top), Stock (left), Books (right). */}
            <g className="vt-splash__nodes">
              <g className="vt-splash__node">
                <circle cx="200" cy="50" r="15" />
                <path d="M193 50 h14 M200 43 v14" />
              </g>
              <g className="vt-splash__node">
                <circle cx="70.1" cy="275" r="15" />
                <path d="M63.6 270.5 l6.5 -3.5 l6.5 3.5 v8 l-6.5 3.5 l-6.5 -3.5 z" />
              </g>
              <g className="vt-splash__node">
                <circle cx="329.9" cy="275" r="15" />
                <path d="M322.9 270 h14 M322.9 275 h14 M322.9 280 h9" />
              </g>
            </g>

            {/* The mark, logo geometry (64-unit grid) scaled ×2.25 around the centre. */}
            <g transform="translate(128 128) scale(2.25)">
              <g className="vt-splash__tile">
                <rect width="64" height="64" rx="16" fill="url(#vtTile)" />
                <rect width="64" height="64" rx="16" fill="url(#vtGloss)" />
                <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="15.25" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.5" />
              </g>
              <path className="vt-splash__arm vt-splash__arm--left" d="M18 19 L32 45" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" pathLength={1} />
              <path className="vt-splash__arm vt-splash__arm--right" d="M46 19 L32 45" stroke="#e0e7ff" strokeWidth="6.5" strokeLinecap="round" pathLength={1} />
              <circle className="vt-splash__dot vt-splash__dot--1" cx="18" cy="19" r="4.6" fill="#fff" />
              <circle className="vt-splash__dot vt-splash__dot--2" cx="46" cy="19" r="4.6" fill="#e0f2fe" />
              <g className="vt-splash__dot vt-splash__dot--hub">
                <circle cx="32" cy="45" r="5.2" fill="#fff" />
                <circle cx="32" cy="45" r="2.1" fill="#7c3aed" />
              </g>
              <g className="vt-splash__sheen" stroke="url(#vtSheen)" strokeWidth="6.5" strokeLinecap="round">
                <path d="M18 19 L32 45" />
                <path d="M46 19 L32 45" />
              </g>
            </g>
          </svg>

          <div className="vt-splash__comet" aria-hidden="true" />
        </div>

        <p className="vt-splash__word">
          Vantra <span className="vt-splash__metal">ERP</span>
        </p>
        <p className="vt-splash__caption">Your business. Connected.</p>
        <div className="vt-splash__progress" aria-hidden="true">
          <span />
        </div>
        <span className="vt-splash__skip">Click or press Esc to skip</span>
      </div>
    </div>
  );
}
