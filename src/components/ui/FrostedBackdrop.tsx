export function FrostedBackdrop({ intense = false }: { intense?: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05070e]">
      {/* Cool Platinum / Sapphire / Ice-Blue Aurora Orbs for Frosted Glass Refraction */}
      <div
        className={`aurora-orb-1 absolute -top-[18%] -left-[12%] h-[58vw] w-[58vw] rounded-full blur-[115px] transition-opacity duration-700 ${
          intense ? 'opacity-65' : 'opacity-45'
        }`}
        style={{
          background: intense
            ? 'radial-gradient(circle, rgba(224,242,254,0.34) 0%, rgba(56,189,248,0.28) 45%, transparent 72%)'
            : 'radial-gradient(circle, rgba(56,189,248,0.38) 0%, rgba(37,99,235,0.24) 48%, transparent 72%)',
        }}
      />
      <div
        className={`aurora-orb-2 absolute top-[15%] -right-[14%] h-[54vw] w-[54vw] rounded-full blur-[120px] transition-opacity duration-700 ${
          intense ? 'opacity-65' : 'opacity-45'
        }`}
        style={{
          background: intense
            ? 'radial-gradient(circle, rgba(148,163,184,0.35) 0%, rgba(59,130,246,0.3) 50%, transparent 74%)'
            : 'radial-gradient(circle, rgba(0,245,212,0.35) 0%, rgba(58,134,255,0.32) 50%, transparent 74%)',
        }}
      />
      <div
        className={`aurora-orb-1 absolute -bottom-[22%] left-[22%] h-[52vw] w-[52vw] rounded-full blur-[120px] transition-opacity duration-700 ${
          intense ? 'opacity-60' : 'opacity-40'
        }`}
        style={{
          background: intense
            ? 'radial-gradient(circle, rgba(186,230,253,0.32) 0%, rgba(30,58,138,0.32) 48%, transparent 74%)'
            : 'radial-gradient(circle, rgba(99,102,241,0.38) 0%, rgba(56,189,248,0.28) 48%, transparent 74%)',
        }}
      />

      {/* Full-screen Frosted Glass Diffuser Layer */}
      <div className="frosted-stage absolute inset-0" />

      {/* Subtle Frosted Grain / Dot Matrix */}
      <div className="frosted-noise absolute inset-0 opacity-40" />
    </div>
  );
}
