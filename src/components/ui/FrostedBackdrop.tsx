export function FrostedBackdrop({ intense = false }: { intense?: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05070e]">
      {/* Animated RGB Aurora Orbs */}
      <div
        className={`aurora-orb-1 absolute -top-[18%] -left-[12%] h-[58vw] w-[58vw] rounded-full blur-[110px] transition-opacity duration-700 ${
          intense ? 'opacity-75' : 'opacity-45'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(255,77,109,0.55) 0%, rgba(255,190,11,0.32) 45%, transparent 72%)',
        }}
      />
      <div
        className={`aurora-orb-2 absolute top-[15%] -right-[14%] h-[54vw] w-[54vw] rounded-full blur-[120px] transition-opacity duration-700 ${
          intense ? 'opacity-75' : 'opacity-45'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(0,245,212,0.5) 0%, rgba(58,134,255,0.4) 50%, transparent 74%)',
        }}
      />
      <div
        className={`aurora-orb-1 absolute -bottom-[22%] left-[22%] h-[52vw] w-[52vw] rounded-full blur-[120px] transition-opacity duration-700 ${
          intense ? 'opacity-70' : 'opacity-40'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(199,125,255,0.52) 0%, rgba(58,134,255,0.32) 48%, transparent 74%)',
        }}
      />

      {/* Full-screen Frosted Glass Diffuser Layer */}
      <div className="frosted-stage absolute inset-0" />

      {/* Subtle Frosted Grain / Dot Matrix */}
      <div className="frosted-noise absolute inset-0 opacity-40" />
    </div>
  );
}
