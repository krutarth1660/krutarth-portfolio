interface GlassSvgDefsProps {
  idPrefix: string;
  x1?: number;
  x2?: number;
}

export function GlassSvgDefs({ idPrefix, x1 = 40, x2 = 580 }: GlassSvgDefsProps) {
  return (
    <defs>
      {/* Liquid Glass Translucent Core Gradient */}
      <linearGradient
        id={`${idPrefix}-liquid-body`}
        gradientUnits="userSpaceOnUse"
        x1={x1}
        y1="0"
        x2={x2}
        y2="320"
      >
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
        <stop offset="35%" stopColor="#e0f2fe" stopOpacity="0.58" />
        <stop offset="70%" stopColor="#cbd5e1" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#f8fafc" stopOpacity="0.85" />
      </linearGradient>

      {/* Frosted Glass Outer Refraction Gradient */}
      <linearGradient
        id={`${idPrefix}-liquid-edge`}
        gradientUnits="userSpaceOnUse"
        x1={x1}
        y1="300"
        x2={x2}
        y2="0"
      >
        <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.38" />
        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.42" />
      </linearGradient>

      {/* Crisp Specular Liquid-Glass Shine */}
      <linearGradient
        id={`${idPrefix}-specular`}
        gradientUnits="userSpaceOnUse"
        x1={x1}
        y1="0"
        x2={x2}
        y2="300"
      >
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
        <stop offset="45%" stopColor="#e0f2fe" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
      </linearGradient>

      {/* Soft Crystal Glass Glow Filter */}
      <filter id={`${idPrefix}-glow`} x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="7" result="blur" />
      </filter>
    </defs>
  );
}
