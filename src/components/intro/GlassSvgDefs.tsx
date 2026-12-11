interface GlassSvgDefsProps {
  idPrefix: string;
  x1?: number;
  x2?: number;
}

export function GlassSvgDefs({ idPrefix, x1 = 40, x2 = 580 }: GlassSvgDefsProps) {
  return (
    <defs>
      {/* Transparent Tinted Glass Body (allows background to show through) */}
      <linearGradient
        id={`${idPrefix}-glass-fill`}
        gradientUnits="userSpaceOnUse"
        x1={x1}
        y1="0"
        x2={x2}
        y2="320"
      >
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
        <stop offset="45%" stopColor="#7dd3fc" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.2" />
      </linearGradient>

      {/* Subtle Glass Rim Edge */}
      <linearGradient
        id={`${idPrefix}-glass-rim`}
        gradientUnits="userSpaceOnUse"
        x1={x1}
        y1="300"
        x2={x2}
        y2="0"
      >
        <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.45" />
        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.4" />
      </linearGradient>

      {/* Razor-Thin Specular Glint (not a solid white line) */}
      <linearGradient
        id={`${idPrefix}-specular`}
        gradientUnits="userSpaceOnUse"
        x1={x1}
        y1="0"
        x2={x2}
        y2="300"
      >
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
        <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.65" />
      </linearGradient>

      {/* Soft Depth Shadow Filter */}
      <filter id={`${idPrefix}-shadow`} x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="4.5" />
      </filter>
    </defs>
  );
}
