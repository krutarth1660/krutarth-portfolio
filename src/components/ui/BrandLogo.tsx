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
        <linearGradient id="nav-kv-pro-bg" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#030712" />
        </linearGradient>
        <linearGradient id="nav-kv-pro-frame" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#e2e8f0" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id="nav-kv-pro-metal" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id="nav-kv-pro-accent" x1="30" y1="18" x2="50" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#nav-kv-pro-bg)" />
      <path
        d="M17 3H47C54.732 3 61 9.26801 61 17V25C45 29 19 29 3 25V17C3 9.26801 9.26801 3 17 3Z"
        fill="#ffffff"
        fillOpacity="0.06"
      />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        stroke="url(#nav-kv-pro-frame)"
        strokeWidth="2.2"
      />

      <path
        d="M16 18V46"
        stroke="url(#nav-kv-pro-metal)"
        strokeWidth="4.8"
        strokeLinecap="round"
      />
      <path
        d="M30 18L18.5 31.5L30.5 46"
        stroke="url(#nav-kv-pro-metal)"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35 18L42.5 46L50 18"
        stroke="url(#nav-kv-pro-accent)"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
