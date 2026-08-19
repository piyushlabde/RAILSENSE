"use client";

// Abstract animated line schematic used behind the hero — evokes a circuit /
// rail-network trace with signal pulses travelling along it. Not literal
// data, just the visual motif that anchors the rest of the page's diagrams.
export default function PulseSchematic() {
  const paths = [
    "M -50 120 L 180 120 L 220 160 L 480 160 L 520 120 L 900 120",
    "M -50 260 L 300 260 L 340 300 L 620 300 L 660 340 L 1200 340",
    "M -50 400 L 140 400 L 180 360 L 500 360 L 540 400 L 1000 400 L 1040 440 L 1300 440",
  ];

  return (
    <svg
      viewBox="0 0 1300 520"
      className="absolute inset-0 h-full w-full opacity-[0.35]"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3ED6C4" stopOpacity="0" />
          <stop offset="50%" stopColor="#3ED6C4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FF7A1A" stopOpacity="0" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#2A333B" strokeWidth="1.5" />
          <path
            d={d}
            fill="none"
            stroke="url(#fade)"
            strokeWidth="2"
            strokeDasharray="140 900"
            className="animate-pulse-line"
            style={{ animationDuration: `${4 + i * 1.4}s`, animationDelay: `${i * 0.6}s` }}
          />
        </g>
      ))}
      {[
        [180, 120], [480, 160], [340, 300], [620, 300], [140, 400], [540, 400], [1040, 440],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={3} fill="#3ED6C4" opacity={0.6} />
      ))}
    </svg>
  );
}
