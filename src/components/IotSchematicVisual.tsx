export function IotSchematicVisual() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#070d1f] via-[#0b1530] to-[#050811]"
      role="img"
      aria-label="Schematic illustration of an IoT sensor network relaying telemetry to a ground analytics gateway"
    >
      <svg viewBox="0 0 640 480" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="iot-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
          </pattern>
          <radialGradient id="iot-hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(56,189,248,0.38)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0)" />
          </radialGradient>
        </defs>

        <rect width="640" height="480" fill="url(#iot-grid)" />

        {/* Orbital / wireless range arcs */}
        <circle cx="320" cy="240" r="190" stroke="rgba(56,189,248,0.12)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="320" cy="240" r="130" stroke="rgba(99,102,241,0.18)" strokeWidth="1" />
        <circle cx="320" cy="240" r="78" stroke="rgba(56,189,248,0.28)" strokeWidth="1.2" />

        {/* Hub glow */}
        <circle cx="320" cy="240" r="95" fill="url(#iot-hub-glow)" />

        {/* Data links from nodes to central gateway */}
        {[
          { x1: 120, y1: 130, label: 'NODE A · ENV' },
          { x1: 520, y1: 130, label: 'NODE B · PWR' },
          { x1: 110, y1: 350, label: 'NODE C · VIB' },
          { x1: 530, y1: 350, label: 'NODE D · OPT' },
          { x1: 320, y1: 72, label: 'NODE E · RF' },
        ].map((node, i) => (
          <g key={node.label}>
            <line
              x1={node.x1}
              y1={node.y1}
              x2="320"
              y2="240"
              stroke={i % 2 === 0 ? 'rgba(56,189,248,0.55)' : 'rgba(129,140,248,0.5)'}
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <rect
              x={node.x1 - 24}
              y={node.y1 - 24}
              width="48"
              height="48"
              rx="10"
              fill="#0c1528"
              stroke="rgba(148,163,184,0.35)"
              strokeWidth="1.2"
            />
            <circle cx={node.x1} cy={node.y1} r="7" fill={i % 2 === 0 ? '#38BDF8' : '#818CF8'} fillOpacity="0.9" />
            <circle cx={node.x1} cy={node.y1} r="2.5" fill="#FFFFFF" />
            <text
              x={node.x1}
              y={node.y1 + 42}
              textAnchor="middle"
              fill="rgba(203,213,225,0.75)"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.08em"
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Central Gateway */}
        <rect
          x="266"
          y="186"
          width="108"
          height="108"
          rx="18"
          fill="#0d172e"
          stroke="rgba(56,189,248,0.75)"
          strokeWidth="1.6"
        />
        <rect
          x="284"
          y="204"
          width="72"
          height="72"
          rx="10"
          fill="#091124"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        <circle cx="320" cy="240" r="14" stroke="#38BDF8" strokeWidth="2" />
        <circle cx="320" cy="240" r="5" fill="#FFFFFF" />
        <text
          x="320"
          y="316"
          textAnchor="middle"
          fill="#E2E8F0"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.1em"
        >
          TELEMETRY GATEWAY
        </text>
        {/* Bottom mini waveform */}
        <path
          d="M 190 426 L 235 426 L 250 408 L 266 442 L 284 418 L 302 426 L 348 426 L 364 402 L 380 438 L 398 420 L 415 426 L 450 426"
          stroke="rgba(56,189,248,0.65)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
