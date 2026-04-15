export function HeroIllustration() {
  return (
    <div className="relative w-full aspect-[16/7] bg-bg2 rounded-xl border border-border overflow-hidden mb-10">
      <svg
        viewBox="0 0 960 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Background grid */}
        <defs>
          <pattern
            id="heroGrid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id="amberGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4a043" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#d4a043" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="greenGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4caf6e" stopOpacity="0" />
            <stop offset="50%" stopColor="#4caf6e" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#4caf6e" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="birdGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#d4a043" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#d4a043" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="960" height="420" fill="#0f1410" />
        <rect width="960" height="420" fill="url(#heroGrid)" />

        {/* Ambient glow behind bird */}
        <circle cx="160" cy="180" r="120" fill="url(#birdGlow)" />

        {/* Bird silhouette */}
        <g transform="translate(100, 110) scale(0.9)">
          {/* Body */}
          <ellipse cx="70" cy="85" rx="50" ry="35" fill="#e8ead6" opacity="0.9" />
          {/* Head */}
          <circle cx="115" cy="60" r="22" fill="#e8ead6" opacity="0.9" />
          {/* Beak */}
          <polygon points="137,56 158,60 137,64" fill="#d4a043" />
          {/* Eye */}
          <circle cx="122" cy="56" r="4" fill="#0f1410" />
          <circle cx="123" cy="55" r="1.5" fill="#e8ead6" />
          {/* Tail */}
          <polygon
            points="20,75 -10,55 -5,80 -15,95 20,95"
            fill="#e8ead6"
            opacity="0.85"
          />
          {/* Wing detail */}
          <path
            d="M50,70 Q80,60 100,75 Q80,80 50,85Z"
            fill="#8a9180"
            opacity="0.5"
          />
          {/* Legs */}
          <line x1="55" y1="118" x2="50" y2="145" stroke="#8a9180" strokeWidth="2" />
          <line x1="75" y1="118" x2="80" y2="145" stroke="#8a9180" strokeWidth="2" />
          {/* Feet */}
          <path d="M42,145 L50,145 L55,140" stroke="#8a9180" strokeWidth="1.5" fill="none" />
          <path d="M72,145 L80,145 L85,140" stroke="#8a9180" strokeWidth="1.5" fill="none" />
          {/* Branch */}
          <line x1="20" y1="147" x2="120" y2="143" stroke="#5a6155" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Sound waves from bird */}
        <g opacity="0.5">
          <path d="M230,160 Q245,150 230,140" stroke="#d4a043" strokeWidth="1.5" fill="none" opacity="0.8">
            <animate attributeName="opacity" values="0.8;0.2;0.8" dur="2s" repeatCount="indefinite" />
          </path>
          <path d="M240,170 Q260,150 240,130" stroke="#d4a043" strokeWidth="1.5" fill="none" opacity="0.6">
            <animate attributeName="opacity" values="0.6;0.15;0.6" dur="2s" begin="0.3s" repeatCount="indefinite" />
          </path>
          <path d="M250,180 Q275,150 250,120" stroke="#d4a043" strokeWidth="1.5" fill="none" opacity="0.4">
            <animate attributeName="opacity" values="0.4;0.1;0.4" dur="2s" begin="0.6s" repeatCount="indefinite" />
          </path>
        </g>

        {/* Arrow: bird → microphone */}
        <line x1="270" y1="155" x2="320" y2="155" stroke="#5a6155" strokeWidth="1" strokeDasharray="4,4">
          <animate attributeName="stroke-dashoffset" values="8;0" dur="1s" repeatCount="indefinite" />
        </line>

        {/* Microphone */}
        <g transform="translate(340, 115)">
          <rect x="0" y="0" width="40" height="80" rx="20" fill="#1e271f" stroke="#5a6155" strokeWidth="1.5" />
          <rect x="12" y="8" width="16" height="35" rx="8" fill="#8a9180" opacity="0.4" />
          <line x1="20" y1="80" x2="20" y2="100" stroke="#5a6155" strokeWidth="2" />
          <ellipse cx="20" cy="102" rx="15" ry="4" fill="none" stroke="#5a6155" strokeWidth="1.5" />
          <text x="20" y="125" textAnchor="middle" fill="#5a6155" fontSize="10" fontFamily="monospace">
            MIC
          </text>
        </g>

        {/* Arrow: mic → Pi */}
        <line x1="400" y1="155" x2="440" y2="155" stroke="#5a6155" strokeWidth="1" strokeDasharray="4,4">
          <animate attributeName="stroke-dashoffset" values="8;0" dur="1s" repeatCount="indefinite" />
        </line>

        {/* Raspberry Pi */}
        <g transform="translate(450, 110)">
          <rect x="0" y="0" width="90" height="90" rx="6" fill="#1e271f" stroke="#4caf6e" strokeWidth="1.5" />
          {/* Pi board details */}
          <rect x="8" y="8" width="20" height="20" rx="2" fill="#2d6b42" opacity="0.5" />
          <rect x="34" y="8" width="12" height="12" rx="1" fill="#4caf6e" opacity="0.3" />
          <rect x="52" y="8" width="12" height="12" rx="1" fill="#4caf6e" opacity="0.3" />
          <rect x="70" y="8" width="12" height="12" rx="1" fill="#4caf6e" opacity="0.3" />
          {/* GPIO pins */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <g key={`pin-${i}`}>
              <rect x={8 + i * 8} y={-4} width={2} height={8} fill="#d4a043" opacity="0.6" />
            </g>
          ))}
          {/* Chip */}
          <rect x="20" y="35" width="50" height="35" rx="3" fill="#2d6b42" stroke="#4caf6e" strokeWidth="0.5" opacity="0.7" />
          <text x="45" y="57" textAnchor="middle" fill="#4caf6e" fontSize="8" fontFamily="monospace">
            BirdNET
          </text>
          {/* LED */}
          <circle cx="75" cy="75" r="3" fill="#4caf6e" opacity="0.8">
            <animate attributeName="opacity" values="0.8;0.3;0.8" dur="1.5s" repeatCount="indefinite" />
          </circle>
          <text x="45" y="108" textAnchor="middle" fill="#5a6155" fontSize="10" fontFamily="monospace">
            RASPBERRY PI
          </text>
        </g>

        {/* Camera attached to Pi */}
        <g transform="translate(465, 60)">
          <rect x="0" y="0" width="30" height="24" rx="3" fill="#1e271f" stroke="#5a6155" strokeWidth="1" />
          <circle cx="15" cy="12" r="7" fill="none" stroke="#8a9180" strokeWidth="1" />
          <circle cx="15" cy="12" r="3" fill="#8a9180" opacity="0.4" />
          <line x1="15" y1="24" x2="15" y2="43" stroke="#5a6155" strokeWidth="1" strokeDasharray="2,2" />
          <text x="15" y="-5" textAnchor="middle" fill="#5a6155" fontSize="9" fontFamily="monospace">
            CAM
          </text>
        </g>

        {/* Arrow: Pi → Cloud */}
        <g>
          <line x1="560" y1="155" x2="620" y2="155" stroke="#d4a043" strokeWidth="1.5" strokeDasharray="6,4">
            <animate attributeName="stroke-dashoffset" values="10;0" dur="0.8s" repeatCount="indefinite" />
          </line>
          {/* Data packet dots */}
          <circle cx="580" cy="155" r="2" fill="#d4a043" opacity="0.6">
            <animate attributeName="cx" values="560;620" dur="1.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;0.8;0" dur="1.2s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Cloud / Supabase */}
        <g transform="translate(630, 120)">
          <rect x="0" y="0" width="80" height="70" rx="8" fill="#1e271f" stroke="#d4a043" strokeWidth="1.5" opacity="0.9" />
          {/* Database icon */}
          <ellipse cx="40" cy="22" rx="22" ry="8" fill="none" stroke="#d4a043" strokeWidth="1" opacity="0.6" />
          <path d="M18,22 L18,45 Q18,53 40,53 Q62,53 62,45 L62,22" fill="none" stroke="#d4a043" strokeWidth="1" opacity="0.6" />
          <ellipse cx="40" cy="33" rx="22" ry="6" fill="none" stroke="#d4a043" strokeWidth="0.5" opacity="0.3" />
          <text x="40" y="84" textAnchor="middle" fill="#5a6155" fontSize="10" fontFamily="monospace">
            SUPABASE
          </text>
        </g>

        {/* Arrow: Cloud → Website */}
        <line x1="730" y1="155" x2="790" y2="155" stroke="#d4a043" strokeWidth="1.5" strokeDasharray="6,4">
          <animate attributeName="stroke-dashoffset" values="10;0" dur="0.8s" repeatCount="indefinite" />
        </line>

        {/* Website/Browser */}
        <g transform="translate(800, 110)">
          <rect x="0" y="0" width="100" height="75" rx="6" fill="#1e271f" stroke="#e8ead6" strokeWidth="1.5" opacity="0.8" />
          {/* Browser chrome */}
          <rect x="0" y="0" width="100" height="16" rx="6" fill="#1e271f" />
          <rect x="0" y="10" width="100" height="6" fill="#1e271f" />
          <line x1="0" y1="16" x2="100" y2="16" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <circle cx="10" cy="8" r="2.5" fill="#5a6155" opacity="0.5" />
          <circle cx="19" cy="8" r="2.5" fill="#5a6155" opacity="0.5" />
          <circle cx="28" cy="8" r="2.5" fill="#5a6155" opacity="0.5" />
          {/* Content lines */}
          <rect x="8" y="24" width="40" height="4" rx="2" fill="#d4a043" opacity="0.4" />
          <rect x="8" y="34" width="84" height="3" rx="1.5" fill="#5a6155" opacity="0.3" />
          <rect x="8" y="42" width="60" height="3" rx="1.5" fill="#5a6155" opacity="0.3" />
          <rect x="8" y="52" width="35" height="14" rx="3" fill="#d4a043" opacity="0.15" />
          <rect x="50" y="52" width="35" height="14" rx="3" fill="#4caf6e" opacity="0.1" />
          <text x="50" y="94" textAnchor="middle" fill="#5a6155" fontSize="10" fontFamily="monospace">
            DASHBOARD
          </text>
        </g>

        {/* Labels along the bottom */}
        <g opacity="0.35">
          <text x="160" y="310" textAnchor="middle" fill="#8a9180" fontSize="11" fontFamily="monospace">
            bird sings
          </text>
          <text x="360" y="310" textAnchor="middle" fill="#8a9180" fontSize="11" fontFamily="monospace">
            mic listens
          </text>
          <text x="495" y="310" textAnchor="middle" fill="#8a9180" fontSize="11" fontFamily="monospace">
            AI identifies
          </text>
          <text x="670" y="310" textAnchor="middle" fill="#8a9180" fontSize="11" fontFamily="monospace">
            data stored
          </text>
          <text x="850" y="310" textAnchor="middle" fill="#8a9180" fontSize="11" fontFamily="monospace">
            you see it
          </text>
        </g>

        {/* Decorative: waveform at the bottom */}
        <g transform="translate(0, 350)" opacity="0.15">
          <path
            d="M0,30 Q40,10 80,30 Q120,50 160,30 Q200,10 240,30 Q280,50 320,30 Q360,10 400,30 Q440,50 480,30 Q520,10 560,30 Q600,50 640,30 Q680,10 720,30 Q760,50 800,30 Q840,10 880,30 Q920,50 960,30"
            stroke="#4caf6e"
            strokeWidth="1.5"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
}
