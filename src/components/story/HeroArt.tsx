// Himalayan peaks at dawn, lit from the left, with prayer flags and a trail in front.
// Colours come from CSS variables, so the scene follows the light and dark themes.

const flagColours = ["#2f6bd0", "#f5f5f2", "#d6333f", "#2b9a5c", "#f2c21b"];

function bez(t: number, a: number, b: number, c: number) {
  return (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
}

export default function HeroArt({ className }: { className?: string }) {
  const P0 = [1110, 470];
  const P1 = [1235, 494];
  const P2 = [1360, 462];
  const flags = Array.from({ length: 9 }, (_, i) => {
    const t = 0.08 + i * 0.105;
    return { x: bez(t, P0[0], P1[0], P2[0]), y: bez(t, P0[1], P1[1], P2[1]), c: flagColours[i % flagColours.length], r: i % 2 ? 4 : -3 };
  });

  return (
    <svg
      className={className}
      viewBox="0 0 1440 600"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Illustration of snowy Himalayan peaks at dawn, with prayer flags and a trail in the foreground"
    >
      <defs>
        <clipPath id="far-range">
          <path d="M0 380 L70 336 L120 352 L190 286 L250 330 L300 312 L370 352 L450 300 L520 340 L590 318 L660 356 L740 296 L810 336 L880 322 L950 360 L1030 300 L1110 342 L1180 316 L1250 352 L1330 300 L1390 330 L1440 318 L1440 600 L0 600Z" />
        </clipPath>
      </defs>

      <circle cx="800" cy="205" r="120" fill="var(--sun)" opacity="0.22" />
      <circle cx="800" cy="205" r="56" fill="var(--sun)" opacity="0.9" />

      {/* far range with snow above a wavy line */}
      <g clipPath="url(#far-range)">
        <rect width="1440" height="600" fill="var(--rock-far)" opacity="0.6" />
        <path
          d="M0 0H1440V318C1300 330 1200 310 1100 324S900 316 800 330 600 312 500 326 300 318 200 330 60 316 0 326Z"
          fill="var(--snow)"
          opacity="0.75"
        />
      </g>

      {/* second peak */}
      <path d="M520 210 230 600H560Z" fill="var(--rock-lit)" />
      <path d="M520 210 560 600H830Z" fill="var(--rock-mid)" />
      <path d="M520 210 431 330 452 322 474 350 497 334 518 358 533 340Z" fill="var(--snow)" />
      <path d="M520 210 533 340 560 328 585 356 610 334Z" fill="var(--snow-shade)" />

      {/* main peak */}
      <path d="M1010 120 640 600H1060Z" fill="var(--rock-lit)" />
      <path d="M1010 120 1060 600H1390Z" fill="var(--rock-mid)" />
      <path d="M1010 120 879 290 902 284 926 316 952 298 978 332 1004 306 1031 338Z" fill="var(--snow)" />
      <path d="M1010 120 1031 338 1062 318 1090 352 1121 322 1150 360 1176 340Z" fill="var(--snow-shade)" />
      <path d="M1010 120 879 290" stroke="var(--snow)" strokeWidth="3" strokeLinecap="round" opacity="0.9" />

      {/* hills */}
      <path
        d="M0 470C110 440 200 452 300 470 410 490 470 466 580 474 700 484 760 512 880 500 990 488 1070 462 1180 470 1290 478 1360 496 1440 486V600H0Z"
        fill="var(--hill)"
      />
      <path
        d="M0 540C150 512 290 520 420 538 560 556 680 574 820 560 960 546 1090 520 1240 528 1330 533 1390 546 1440 552V600H0Z"
        fill="var(--ground)"
      />
      <path
        d="M520 600C560 580 610 566 690 560 770 554 840 556 900 548"
        fill="none"
        stroke="var(--trail)"
        strokeWidth="4"
        strokeDasharray="2 11"
        strokeLinecap="round"
      />

      {/* prayer flags */}
      <path d="M1110 470V548M1360 462V540" stroke="var(--ground)" strokeWidth="4" strokeLinecap="round" />
      <path d={`M${P0.join(" ")}Q${P1.join(" ")} ${P2.join(" ")}`} fill="none" stroke="var(--snow-shade)" strokeWidth="1.5" />
      {flags.map((f, i) => (
        <rect key={i} x={f.x - 7} y={f.y} width="14" height="18" rx="1.5" fill={f.c} transform={`rotate(${f.r} ${f.x} ${f.y})`} />
      ))}
    </svg>
  );
}
