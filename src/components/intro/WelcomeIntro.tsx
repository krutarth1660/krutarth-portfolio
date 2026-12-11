import { useEffect, useRef } from 'react';
import { GlassSvgDefs } from './GlassSvgDefs';

const WELCOME_PATHS = [
  'M 30.6 132.0 C 40.6 124.0, 45.0 100.0, 51.0 90.0 C 43.0 110.0, 31.0 150.0, 45.0 150.0 C 57.0 150.0, 68.0 115.0, 74.2 94.0 C 67.0 120.0, 59.0 150.0, 73.0 150.0 C 87.0 150.0, 100.0 115.0, 101.0 90.0 C 96.2 104.0, 103.4 108.0, 112.2 104.0 C 120.2 101.0, 144.2 114.0, 146.8 101.0 C 149.6 87.0, 129.8 86.0, 120.8 106.0 C 111.4 128.0, 113.0 150.0, 128.0 150.0 C 139.0 150.0, 147.0 140.0, 158.6 132.0 C 168.6 124.0, 203.0 70.0, 209.4 38.0 C 214.2 14.0, 195.8 16.0, 188.6 42.0 C 181.0 70.0, 173.0 110.0, 171.0 130.0 C 169.4 148.0, 178.6 152.0, 187.4 148.0 C 194.0 145.0, 197.0 140.0, 204.6 132.0 C 214.6 124.0, 218.6 102.0, 234.8 91.0 C 247.4 83.0, 255.2 94.0, 245.6 102.0 C 252.6 92.0, 244.6 87.0, 234.8 91.0 C 222.6 97.0, 214.4 113.0, 212.6 127.0 C 210.6 142.0, 216.0 150.0, 226.0 150.0 C 237.0 150.0, 245.0 140.0, 256.6 132.0 C 266.6 124.0, 281.0 90.0, 295.0 90.0 C 280.0 90.0, 267.6 107.0, 264.4 123.0 C 261.0 140.0, 267.0 150.0, 277.0 150.0 C 291.0 150.0, 302.6 132.0, 305.8 116.0 C 309.0 100.0, 304.0 90.0, 295.0 90.0 C 292.4 103.0, 304.2 109.0, 318.0 105.0 C 326.0 107.0, 325.0 90.0, 334.0 90.0 C 343.0 90.0, 327.0 125.0, 319.0 150.0 C 329.0 120.0, 347.0 90.0, 357.0 90.0 C 369.0 90.0, 352.0 125.0, 345.0 150.0 C 355.0 120.0, 373.0 90.0, 384.0 90.0 C 397.0 90.0, 371.0 130.0, 374.0 145.0 C 376.4 153.0, 388.6 142.0, 400.6 132.0 C 410.6 124.0, 438.2 114.0, 440.8 101.0 C 443.6 87.0, 423.8 86.0, 414.8 106.0 C 405.4 128.0, 407.0 150.0, 422.0 150.0 C 433.0 150.0, 441.0 140.0, 452.6 132.0',
  'M 496.6 132.0 C 506.6 124.0, 525.4 78.0, 538.4 48.0 C 527.0 80.0, 509.8 116.0, 508.2 134.0 C 506.4 153.0, 522.2 154.0, 540.6 132.0 C 550.6 124.0, 565.0 90.0, 579.0 90.0 C 564.0 90.0, 551.6 107.0, 548.4 123.0 C 545.0 140.0, 551.0 150.0, 561.0 150.0 C 575.0 150.0, 586.6 132.0, 589.8 116.0 C 593.0 100.0, 588.0 90.0, 579.0 90.0 C 576.4 103.0, 588.2 109.0, 602.0 105.0',
  'M 510.6 82.0 C 510.6 82.0, 547.0 80.0, 547.0 80.0',
  'M 112.4 243.0 C 126.4 223.0, 141.2 229.0, 132.8 251.0 C 120.0 285.0, 102.0 325.0, 90.0 355.0',
  'M 182.8 231.0 C 162.0 255.0, 133.2 289.0, 112.4 293.0 C 139.6 287.0, 122.0 345.0, 134.4 353.0 C 141.2 359.0, 152.0 345.0, 163.6 337.0 C 173.6 329.0, 179.0 310.0, 186.4 293.0 C 186.0 305.0, 198.8 301.0, 210.2 299.0 C 203.2 319.0, 189.8 346.0, 195.4 353.0 C 200.4 358.0, 208.0 345.0, 217.6 337.0 C 227.6 329.0, 233.0 310.0, 240.0 295.0 C 233.0 315.0, 217.0 355.0, 234.0 355.0 C 248.0 355.0, 263.0 320.0, 272.0 295.0 C 265.0 315.0, 249.0 355.0, 264.0 355.0 C 270.0 355.0, 274.0 345.0, 283.6 337.0 C 293.6 329.0, 312.4 283.0, 325.4 253.0 C 314.0 285.0, 296.8 321.0, 295.2 339.0 C 293.4 358.0, 309.2 359.0, 327.6 337.0 C 337.6 329.0, 361.6 307.0, 370.4 303.0 C 369.2 289.0, 343.4 293.0, 335.6 327.0 C 328.4 358.0, 353.2 359.0, 370.4 303.0 C 366.0 320.0, 353.4 348.0, 359.4 353.0 C 365.4 358.0, 373.8 346.0, 383.6 337.0 C 393.6 329.0, 399.0 310.0, 406.4 293.0 C 406.0 305.0, 418.8 301.0, 430.2 299.0 C 423.2 319.0, 409.8 346.0, 415.4 353.0 C 420.4 358.0, 428.0 345.0, 437.6 337.0 C 447.6 329.0, 466.4 283.0, 479.4 253.0 C 468.0 285.0, 450.8 321.0, 449.2 339.0 C 447.4 358.0, 463.2 359.0, 481.6 337.0 C 491.6 329.0, 526.0 275.0, 532.4 243.0 C 537.2 219.0, 518.8 221.0, 511.6 247.0 C 502.0 285.0, 492.0 325.0, 484.0 355.0 C 494.0 325.0, 513.6 297.0, 526.6 297.0 C 539.6 297.0, 517.4 333.0, 516.6 347.0 C 517.0 360.0, 529.6 347.0, 541.6 337.0',
  'M 297.6 287.0 C 297.6 287.0, 334.0 285.0, 334.0 285.0',
  'M 451.6 287.0 C 451.6 287.0, 488.0 285.0, 488.0 285.0',
  'M 136.2 444.0 C 126.0 480.0, 106.0 530.0, 91.0 560.0',
  'M 103.0 470.0 C 112.6 432.0, 182.6 422.0, 174.6 462.0 C 168.2 494.0, 135.8 506.0, 115.0 500.0',
  'M 150.6 542.0 C 160.6 534.0, 175.0 500.0, 189.0 500.0 C 174.0 500.0, 161.6 517.0, 158.4 533.0 C 155.0 550.0, 161.0 560.0, 171.0 560.0 C 185.0 560.0, 196.6 542.0, 199.8 526.0 C 203.0 510.0, 198.0 500.0, 189.0 500.0 C 186.4 513.0, 198.2 519.0, 212.0 515.0 C 220.0 517.0, 222.0 515.0, 229.4 498.0 C 229.0 510.0, 241.8 506.0, 253.2 504.0 C 246.2 524.0, 232.8 551.0, 238.4 558.0 C 243.4 563.0, 251.0 550.0, 260.6 542.0 C 270.6 534.0, 289.4 488.0, 302.4 458.0 C 291.0 490.0, 273.8 526.0, 272.2 544.0 C 270.4 563.0, 286.2 564.0, 304.6 542.0 C 314.6 534.0, 349.0 480.0, 355.4 448.0 C 360.2 424.0, 341.8 426.0, 335.6 452.0 C 324.0 500.0, 313.0 570.0, 307.0 595.0 C 301.0 620.0, 283.8 616.0, 292.8 596.0 C 300.0 580.0, 316.6 562.0, 327.2 554.0 C 334.2 549.0, 341.8 546.0, 348.6 542.0 C 358.6 534.0, 373.0 500.0, 387.0 500.0 C 372.0 500.0, 359.6 517.0, 356.4 533.0 C 353.0 550.0, 359.0 560.0, 369.0 560.0 C 383.0 560.0, 394.6 542.0, 397.8 526.0 C 401.0 510.0, 396.0 500.0, 387.0 500.0 C 384.4 513.0, 396.2 519.0, 410.0 515.0 C 418.0 517.0, 449.0 480.0, 455.4 448.0 C 460.2 424.0, 441.8 426.0, 434.6 452.0 C 427.0 480.0, 419.0 520.0, 417.0 540.0 C 415.4 558.0, 424.6 562.0, 433.4 558.0 C 440.0 555.0, 443.0 550.0, 450.6 542.0 C 460.6 534.0, 466.0 515.0, 475.0 500.0 C 468.0 520.0, 453.6 552.0, 460.4 558.0 C 466.2 564.0, 476.6 552.0, 486.6 542.0 C 496.6 534.0, 511.0 500.0, 525.0 500.0 C 510.0 500.0, 497.6 517.0, 494.4 533.0 C 491.0 550.0, 497.0 560.0, 507.0 560.0 C 521.0 560.0, 532.6 542.0, 535.8 526.0 C 539.0 510.0, 534.0 500.0, 525.0 500.0 C 522.4 513.0, 534.2 519.0, 548.0 515.0',
  'M 274.6 492.0 C 274.6 492.0, 311.0 490.0, 311.0 490.0',
  'M 483.0 480.0 C 483.0 480.0, 484.8 476.0, 484.8 476.0',
];

const WRITE_MS = 4200;
const HOLD_MS = 1050;
const FADE_MS = 550;
const TOTAL_MS = WRITE_MS + HOLD_MS + FADE_MS;

interface WelcomeIntroProps {
  onComplete?: () => void;
}

export function WelcomeIntro({ onComplete }: WelcomeIntroProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const groups = Array.from(svg.querySelectorAll<SVGGElement>('g[data-stroke-idx]'));
    const pathRefs = groups.map((g) => g.querySelector<SVGPathElement>('path[data-layer="core"]')!);
    const lengths = pathRefs.map((p) => p.getTotalLength());
    const totalLength = lengths.reduce((a, b) => a + b, 0);

    const animations: Animation[] = [];
    let elapsed = 0;

    groups.forEach((group, idx) => {
      const len = lengths[idx];
      const start = elapsed / TOTAL_MS;
      elapsed += (WRITE_MS * len) / totalLength;
      const end = elapsed / TOTAL_MS;
      const fadeStart = (WRITE_MS + HOLD_MS) / TOTAL_MS;

      const layers = Array.from(group.querySelectorAll<SVGPathElement>('path[data-layer]'));
      layers.forEach((path) => {
        const targetOpacity = Number(path.dataset.opacity ?? 1);
        path.style.strokeDasharray = `${len} ${len * 2}`;
        const anim = path.animate(
          [
            { strokeDashoffset: len, opacity: 0, offset: 0 },
            { strokeDashoffset: len, opacity: 0, offset: start },
            { opacity: targetOpacity, offset: Math.min(start + 0.001, end) },
            { strokeDashoffset: 0, opacity: targetOpacity, offset: end },
            { strokeDashoffset: 0, opacity: targetOpacity, offset: fadeStart },
            { strokeDashoffset: 0, opacity: 0, offset: 1 },
          ],
          {
            duration: TOTAL_MS,
            fill: 'forwards',
          },
        );
        animations.push(anim);
      });
    });

    const last = animations[animations.length - 1];
    if (last && onComplete) {
      last.onfinish = () => onComplete();
    }

    return () => {
      animations.forEach((a) => a.cancel());
    };
  }, [onComplete]);

  return (
    <div className="flex w-full max-w-2xl flex-col items-center justify-center px-6">
      <div className="relative w-full overflow-hidden rounded-[2rem] border border-white/20 bg-white/[0.045] px-6 py-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.28),0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-3xl sm:px-10 sm:py-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.07] to-transparent" />
        <svg
          ref={svgRef}
          viewBox="0 0 640 630"
          role="img"
          aria-label="welcome to Krutarth Portfolio"
          className="relative mx-auto max-h-[68vh] w-full max-w-[520px] overflow-visible"
        >
          <GlassSvgDefs idPrefix="welcome" x1={60} x2={580} />
          <g>
            {WELCOME_PATHS.map((d, idx) => (
              <g key={idx} data-stroke-idx={idx}>
                {/* Layer 1: 3D Depth Drop Shadow */}
                <path
                  data-layer="shadow"
                  data-opacity="0.55"
                  d={d}
                  transform="translate(2, 3.5)"
                  fill="none"
                  stroke="#020617"
                  strokeWidth={16.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#welcome-shadow)"
                />
                {/* Layer 2: Glass Outer Rim */}
                <path
                  data-layer="rim"
                  data-opacity="0.5"
                  d={d}
                  fill="none"
                  stroke="url(#welcome-glass-rim)"
                  strokeWidth={16}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Layer 3: Transparent Liquid Glass Body */}
                <path
                  data-layer="core"
                  data-opacity="0.95"
                  d={d}
                  fill="none"
                  stroke="url(#welcome-glass-fill)"
                  strokeWidth={13}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Layer 4: Razor-Thin Specular Highlight */}
                <path
                  data-layer="specular"
                  data-opacity="0.85"
                  d={d}
                  transform="translate(-1.5, -2)"
                  fill="none"
                  stroke="url(#welcome-specular)"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
