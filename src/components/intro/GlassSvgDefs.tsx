interface GlassSvgDefsProps {
  idPrefix: string;
  x1?: number;
  x2?: number;
}

export function GlassSvgDefs({ idPrefix, x1 = 40, x2 = 580 }: GlassSvgDefsProps) {
  return (
    <defs>
      {/* Animated RGB Prismatic Gradient */}
      <linearGradient
        id={`${idPrefix}-rgb`}
        gradientUnits="userSpaceOnUse"
        x1={x1}
        y1="0"
        x2={x2}
        y2="0"
      >
        <stop offset="0%" stopColor="#ff4d6d">
          <animate
            attributeName="stop-color"
            values="#ff4d6d;#ffbe0b;#00f5d4;#3a86ff;#c77dff;#ff4d6d"
            dur="6s"
            repeatCount="indefinite"
          />
        </stop>
        <stop offset="33%" stopColor="#ffbe0b">
          <animate
            attributeName="stop-color"
            values="#ffbe0b;#00f5d4;#3a86ff;#c77dff;#ff4d6d;#ffbe0b"
            dur="6s"
            repeatCount="indefinite"
          />
        </stop>
        <stop offset="66%" stopColor="#00f5d4">
          <animate
            attributeName="stop-color"
            values="#00f5d4;#3a86ff;#c77dff;#ff4d6d;#ffbe0b;#00f5d4"
            dur="6s"
            repeatCount="indefinite"
          />
        </stop>
        <stop offset="100%" stopColor="#7a7cff">
          <animate
            attributeName="stop-color"
            values="#7a7cff;#c77dff;#ff4d6d;#ffbe0b;#00f5d4;#7a7cff"
            dur="6s"
            repeatCount="indefinite"
          />
        </stop>
      </linearGradient>

      {/* Glass Specular Edge Highlight */}
      <linearGradient
        id={`${idPrefix}-specular`}
        gradientUnits="userSpaceOnUse"
        x1={x1}
        y1="0"
        x2={x2}
        y2="300"
      >
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#e2f8ff" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.9" />
      </linearGradient>

      {/* Soft Chromatic Glow Filter */}
      <filter id={`${idPrefix}-glow`} x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="8" result="blur" />
      </filter>
    </defs>
  );
}
