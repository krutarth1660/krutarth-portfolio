import { useEffect, useRef } from 'react';
import { GlassSvgDefs } from './GlassSvgDefs';

const HELLO_PATH = `
  M 40 195
  C 80 175, 138 105, 140 62
  C 141 30, 114 34, 106 78
  C 98 120, 90 170, 84 206
  C 94 168, 116 134, 140 134
  C 164 134, 156 166, 150 185
  C 143 210, 166 212, 184 196
  C 204 184, 232 168, 232 149
  C 232 129, 201 129, 190 156
  C 179 185, 190 206, 214 205
  C 236 204, 253 190, 266 171
  C 290 138, 320 88, 320 58
  C 320 30, 293 34, 284 80
  C 276 122, 262 180, 274 198
  C 285 214, 306 202, 321 181
  C 345 146, 375 90, 375 60
  C 375 32, 348 36, 339 82
  C 331 124, 317 180, 329 198
  C 340 214, 362 206, 378 188
  C 386 160, 408 137, 433 137
  C 458 137, 464 164, 450 187
  C 434 213, 397 213, 395 186
  C 393 162, 412 137, 433 137
  C 439 158, 465 166, 500 148
`;

interface HelloIntroProps {
  onComplete?: () => void;
}

export function HelloIntro({ onComplete }: HelloIntroProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const layers = Array.from(svg.querySelectorAll<SVGPathElement>('path[data-layer]'));
    const animations: Animation[] = [];

    layers.forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length} ${length * 2}`;
      const targetOpacity = Number(path.dataset.opacity ?? 1);
      const anim = path.animate(
        [
          { strokeDashoffset: length, opacity: 0, offset: 0 },
          { opacity: targetOpacity, offset: 0.03 },
          { strokeDashoffset: 0, opacity: targetOpacity, offset: 0.68 },
          { strokeDashoffset: 0, opacity: targetOpacity, offset: 0.88 },
          { strokeDashoffset: 0, opacity: 0, offset: 1 },
        ],
        {
          duration: 4200,
          easing: 'cubic-bezier(0.37, 0, 0.63, 1)',
          fill: 'forwards',
        },
      );
      animations.push(anim);
    });

    const primary = animations[0];
    if (primary && onComplete) {
      primary.onfinish = () => onComplete();
    }

    return () => {
      animations.forEach((a) => a.cancel());
    };
  }, [onComplete]);

  return (
    <div className="flex w-full max-w-2xl flex-col items-center justify-center px-6">
      <div className="relative w-full overflow-hidden rounded-[2rem] border border-white/20 bg-white/[0.045] px-6 py-12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.28),0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-3xl sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.07] to-transparent" />
        <svg
          ref={svgRef}
          viewBox="30 25 482 200"
          role="img"
          aria-label="hello"
          className="relative mx-auto w-full max-w-[560px] overflow-visible"
        >
          <GlassSvgDefs idPrefix="hello" x1={40} x2={500} />

          {/* Layer 1: 3D Depth Drop Shadow */}
          <path
            data-layer="shadow"
            data-opacity="0.55"
            d={HELLO_PATH}
            transform="translate(2, 3.5)"
            fill="none"
            stroke="#020617"
            strokeWidth={16}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#hello-shadow)"
          />

          {/* Layer 2: Glass Outer Rim */}
          <path
            data-layer="rim"
            data-opacity="0.5"
            d={HELLO_PATH}
            fill="none"
            stroke="url(#hello-glass-rim)"
            strokeWidth={15.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Layer 3: Transparent Liquid Glass Body */}
          <path
            data-layer="core"
            data-opacity="0.95"
            d={HELLO_PATH}
            fill="none"
            stroke="url(#hello-glass-fill)"
            strokeWidth={12.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Layer 4: Razor-Thin Specular Highlight */}
          <path
            data-layer="specular"
            data-opacity="0.85"
            d={HELLO_PATH}
            transform="translate(-1.5, -2)"
            fill="none"
            stroke="url(#hello-specular)"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
