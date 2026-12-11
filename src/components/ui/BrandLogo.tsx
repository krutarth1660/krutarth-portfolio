export function BrandLogo({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-label="Krutarth Visavadiya KV Logo"
    >
      <defs>
        <linearGradient id="nav-kv-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0d1326" />
          <stop offset="100%" stopColor="#05070e" />
        </linearGradient>
        <linearGradient id="nav-kv-rgb" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff4d6d" />
          <stop offset="28%" stopColor="#ffbe0b" />
          <stop offset="56%" stopColor="#00f5d4" />
          <stop offset="82%" stopColor="#3a86ff" />
          <stop offset="100%" stopColor="#c77dff" />
        </linearGradient>
        <linearGradient id="nav-kv-glass" x1="12" y1="6" x2="52" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#nav-kv-bg)" />
      <rect x="3" y="3" width="58" height="28" rx="15" fill="url(#nav-kv-glass)" />
      <rect x="2" y="2" width="60" height="60" rx="16" stroke="url(#nav-kv-rgb)" strokeWidth="2.5" />

      <path d="M16 18V46" stroke="url(#nav-kv-rgb)" strokeWidth="4.5" strokeLinecap="round" />
      <path
        d="M30 18L17.5 31.5L30.5 46"
        stroke="url(#nav-kv-rgb)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34.5 18L42.5 46L50.5 18"
        stroke="#ffffff"
        strokeOpacity="0.92"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="42.5" cy="18" r="2.2" fill="#00f5d4" />
    </svg>
  );
}
