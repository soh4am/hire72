import type { Insight } from "@/lib/insights";

/** Abstract geometric illustrations for Insights. No stock imagery. */
export function InsightArt({ kind, className = "" }: { kind: Insight["art"]; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-brand-50 ${className}`}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" aria-hidden>
        <defs>
          <linearGradient id={`g-${kind}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2F6BF0" />
            <stop offset="1" stopColor="#06266F" />
          </linearGradient>
          <pattern id={`dots-${kind}`} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="#93B5FA" />
          </pattern>
        </defs>
        <rect width="400" height="260" fill={`url(#dots-${kind})`} opacity="0.55" />
        {kind === "india" && (
          <g>
            <circle cx="250" cy="150" r="92" fill={`url(#g-${kind})`} />
            <circle cx="250" cy="150" r="130" fill="none" stroke="#5B8DF6" strokeWidth="1.5" strokeDasharray="4 6" />
            <circle cx="250" cy="150" r="170" fill="none" stroke="#C4D6FC" strokeWidth="1.5" />
            {[[-60, -70], [70, -40], [40, 60], [-80, 30], [0, 0]].map(([dx, dy], i) => (
              <circle key={i} cx={250 + dx * 0.9} cy={150 + dy * 0.9} r={i === 4 ? 9 : 5} fill="#fff" />
            ))}
            <rect x="40" y="40" width="96" height="96" fill="#fff" />
            <rect x="40" y="40" width="96" height="96" fill="none" stroke="#0B3FB8" strokeWidth="2" />
            <text x="88" y="100" textAnchor="middle" fontFamily="var(--font-manrope)" fontWeight="800" fontSize="34" fill="#0B3FB8">IN</text>
          </g>
        )}
        {kind === "ai" && (
          <g>
            {Array.from({ length: 5 }).map((_, r) =>
              Array.from({ length: 8 }).map((_, c) => {
                const on = (r * 3 + c * 5) % 7 === 0;
                return <rect key={`${r}-${c}`} x={40 + c * 42} y={30 + r * 42} width="30" height="30" rx="2" fill={on ? "#0B3FB8" : "#fff"} stroke={on ? "none" : "#C4D6FC"} />;
              })
            )}
            <path d="M55 45 L139 87 L223 129 L307 171 L349 213" fill="none" stroke="#2F6BF0" strokeWidth="3" />
            <circle cx="349" cy="213" r="10" fill="#06266F" />
          </g>
        )}
        {kind === "global" && (
          <g>
            <path d="M40 200 Q 200 20 360 200" fill="none" stroke={`url(#g-${kind})`} strokeWidth="6" strokeLinecap="round" />
            <path d="M90 200 Q 200 80 310 200" fill="none" stroke="#5B8DF6" strokeWidth="3" strokeLinecap="round" />
            <path d="M140 200 Q 200 140 260 200" fill="none" stroke="#93B5FA" strokeWidth="2" strokeLinecap="round" />
            <line x1="20" y1="200" x2="380" y2="200" stroke="#06266F" strokeWidth="2" />
            {[40, 90, 140, 260, 310, 360].map((x) => (
              <circle key={x} cx={x} cy="200" r="7" fill="#fff" stroke="#0B3FB8" strokeWidth="3" />
            ))}
            <circle cx="200" cy="200" r="14" fill="#0B3FB8" />
          </g>
        )}
        {kind === "bars" && (
          <g>
            {[60, 95, 130, 170, 205].map((h, i) => (
              <rect key={i} x={70 + i * 58} y={220 - h} width="36" height={h} rx="4" fill={i === 4 ? "#0B3FB8" : i === 3 ? "#2F6BF0" : "#93B5FA"} />
            ))}
            <line x1="50" y1="220" x2="360" y2="220" stroke="#06266F" strokeWidth="2" />
            <path d="M88 150 L146 120 L204 95 L262 60 L320 30" fill="none" stroke="#06266F" strokeWidth="2.5" strokeDasharray="5 6" />
          </g>
        )}
        {kind === "hubs" && (
          <g>
            {[[120, 70], [95, 140], [170, 200], [190, 160], [215, 195]].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x + 60} cy={y} r={i === 2 ? 26 : 18} fill={i === 2 ? "#0B3FB8" : "#fff"} stroke="#0B3FB8" strokeWidth="3" />
                <circle cx={x + 60} cy={y} r="5" fill={i === 2 ? "#fff" : "#0B3FB8"} />
              </g>
            ))}
            <path d="M180 70 L155 140 L230 200 M155 140 L250 160 L275 195" fill="none" stroke="#5B8DF6" strokeWidth="2" strokeDasharray="4 5" />
          </g>
        )}
        {kind === "clock" && (
          <g>
            <circle cx="200" cy="130" r="95" fill="#fff" stroke="#C4D6FC" strokeWidth="18" />
            <path d="M200 35 A95 95 0 1 1 105 130" fill="none" stroke="#0B3FB8" strokeWidth="18" />
            <text x="200" y="146" textAnchor="middle" fontFamily="var(--font-manrope)" fontWeight="800" fontSize="52" fill="#071A3D">72</text>
          </g>
        )}
      </svg>
    </div>
  );
}
