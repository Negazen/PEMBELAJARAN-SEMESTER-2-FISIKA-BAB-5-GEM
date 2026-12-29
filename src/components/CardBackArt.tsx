import { SubbabId } from '../types/game';

interface SubbabGraphicProps {
  subbab: SubbabId;
  colorHex: string;
  className?: string;
}

export function SubbabGraphic({ subbab, colorHex, className = 'w-12 h-12' }: SubbabGraphicProps) {
  if (subbab === 'A') {
    // Orthogonal E-B transverse wave emblem
    return (
      <svg viewBox="0 0 64 48" className={className} fill="none" aria-hidden="true">
        <line x1="4" y1="24" x2="60" y2="24" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
        <path
          d="M6 24 C12 4, 20 4, 26 24 C32 44, 40 44, 46 24 C50 12, 54 12, 58 24"
          stroke={colorHex}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M6 24 C14 14, 22 14, 28 24 C34 34, 42 34, 48 24 C52 18, 55 18, 58 24"
          stroke="#d97706"
          strokeWidth="1.8"
          strokeDasharray="2.5 2.5"
          strokeLinecap="round"
        />
        <polygon points="60,24 55,21 55,27" fill="#64748b" />
      </svg>
    );
  }

  if (subbab === 'B') {
    // Prism dispersion emblem
    return (
      <svg viewBox="0 0 64 48" className={className} fill="none" aria-hidden="true">
        <line x1="4" y1="26" x2="24" y2="24" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
        <polygon points="32,8 18,38 46,38" fill="#eef2ff" stroke={colorHex} strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="40" y1="22" x2="60" y2="14" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
        <line x1="41" y1="24" x2="60" y2="20" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="42" y1="26" x2="60" y2="26" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
        <line x1="43" y1="28" x2="60" y2="32" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
        <line x1="44" y1="30" x2="60" y2="38" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (subbab === 'C') {
    // Energy density & Poynting intensity vector emblem
    return (
      <svg viewBox="0 0 64 48" className={className} fill="none" aria-hidden="true">
        <rect x="20" y="10" width="24" height="28" rx="3" stroke={colorHex} strokeWidth="2" fill="#fffbeb" transform="skewY(-12) translate(0 6)" />
        <line x1="6" y1="24" x2="54" y2="24" stroke={colorHex} strokeWidth="2.4" strokeLinecap="round" />
        <polygon points="58,24 51,19.5 51,28.5" fill={colorHex} />
        <line x1="12" y1="14" x2="26" y2="14" stroke="#f59e0b" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="3 2" />
        <line x1="12" y1="34" x2="26" y2="34" stroke="#f59e0b" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="3 2" />
      </svg>
    );
  }

  // Subbab D: Radar / Antenna waves emblem
  return (
    <svg viewBox="0 0 64 48" className={className} fill="none" aria-hidden="true">
      <line x1="20" y1="40" x2="20" y2="20" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="12" y1="40" x2="28" y2="40" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="20" cy="18" r="3.5" fill={colorHex} />
      <path d="M29 11 C35 16, 35 22, 29 27" stroke={colorHex} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M36 7 C46 15, 46 25, 36 33" stroke={colorHex} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.72" />
      <path d="M44 4 C57 14, 57 27, 44 37" stroke={colorHex} strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.45" />
    </svg>
  );
}

export function HeroWaveDiagram() {
  return (
    <svg viewBox="0 0 420 180" className="w-full h-auto" fill="none" aria-label="Diagram gelombang elektromagnetik transversal E dan B">
      {/* Subtle coordinate frame */}
      <line x1="20" y1="90" x2="400" y2="90" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 4" />
      <polygon points="404,90 395,85 395,95" fill="#475569" />
      <text x="392" y="110" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#475569" textAnchor="end">
        arah rambat (c)
      </text>

      {/* Vertical axis */}
      <line x1="48" y1="18" x2="48" y2="162" stroke="#cbd5e1" strokeWidth="1.2" />
      <text x="56" y="28" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#0284c7" fontWeight="600">
        E (listrik)
      </text>

      {/* Oblique B axis */}
      <line x1="18" y1="126" x2="86" y2="48" stroke="#cbd5e1" strokeWidth="1.2" />
      <text x="90" y="54" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#d97706" fontWeight="600">
        B (magnet)
      </text>

      {/* Vertical E-field vectors */}
      {[72, 96, 120, 144, 168, 192, 216, 240, 264, 288, 312, 336, 360].map((x) => {
        const phase = ((x - 48) / 140) * Math.PI * 2;
        const y = 90 - Math.sin(phase) * 56;
        return (
          <line
            key={`e-${x}`}
            x1={x}
            y1="90"
            x2={x}
            y2={y}
            stroke="#0284c7"
            strokeWidth="1.1"
            strokeOpacity="0.45"
          />
        );
      })}

      {/* B-field wave (projected oblique) */}
      <path
        d={(() => {
          const pts: string[] = [];
          for (let x = 48; x <= 380; x += 4) {
            const phase = ((x - 48) / 140) * Math.PI * 2;
            const s = Math.sin(phase);
            const bx = x + s * 18;
            const by = 90 - s * 24;
            pts.push(`${x === 48 ? 'M' : 'L'} ${bx.toFixed(1)} ${by.toFixed(1)}`);
          }
          return pts.join(' ');
        })()}
        stroke="#d97706"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeOpacity="0.9"
      />

      {/* E-field wave (vertical sine) */}
      <path
        d={(() => {
          const pts: string[] = [];
          for (let x = 48; x <= 380; x += 4) {
            const phase = ((x - 48) / 140) * Math.PI * 2;
            const ey = 90 - Math.sin(phase) * 56;
            pts.push(`${x === 48 ? 'M' : 'L'} ${x.toFixed(1)} ${ey.toFixed(1)}`);
          }
          return pts.join(' ');
        })()}
        stroke="#0284c7"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
