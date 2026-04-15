const birds = [
  {
    name: "American Robin",
    latin: "Turdus migratorius",
    season: "year round",
    color: "#c84b31",
    accent: "#e87461",
    fact: "First to sing at dawn, last to stop at dusk.",
  },
  {
    name: "Black-capped Chickadee",
    latin: "Poecile atricapillus",
    season: "year round",
    color: "#6b7280",
    accent: "#9ca3af",
    fact: "Can lower its body temperature to survive cold nights.",
  },
  {
    name: "House Finch",
    latin: "Haemorhous mexicanus",
    season: "year round",
    color: "#dc2626",
    accent: "#f87171",
    fact: "Males get their red color from the berries they eat.",
  },
  {
    name: "Yellow Warbler",
    latin: "Setophaga petechia",
    season: "summer",
    color: "#d4a043",
    accent: "#f0bb5f",
    fact: "One of the first migratory warblers to arrive in spring.",
  },
  {
    name: "Western Scrub-Jay",
    latin: "Aphelocoma californica",
    season: "year round",
    color: "#3b82f6",
    accent: "#60a5fa",
    fact: "Can remember thousands of food cache locations.",
  },
  {
    name: "Cooper's Hawk",
    latin: "Accipiter cooperii",
    season: "year round",
    color: "#78716c",
    accent: "#a8a29e",
    fact: "When the feeder goes silent, one is probably nearby.",
  },
];

function BirdSilhouette({ color, accent }: { color: string; accent: string }) {
  return (
    <svg viewBox="0 0 120 100" fill="none" className="w-full h-full">
      <defs>
        <radialGradient id={`glow-${color}`} cx="0.5" cy="0.5" r="0.6">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="50" r="40" fill={`url(#glow-${color})`} />
      {/* Bird body */}
      <ellipse cx="55" cy="48" rx="22" ry="14" fill={color} opacity="0.7" />
      {/* Head */}
      <circle cx="74" cy="38" r="10" fill={color} opacity="0.75" />
      {/* Beak */}
      <polygon points="84,36 96,38 84,40" fill={accent} opacity="0.9" />
      {/* Eye */}
      <circle cx="77" cy="36" r="2" fill="#0f1410" />
      {/* Tail */}
      <polygon points="33,42 18,30 22,45 16,55 33,52" fill={color} opacity="0.6" />
      {/* Wing */}
      <path d="M42,42 Q58,36 70,44 Q58,46 42,50Z" fill={accent} opacity="0.25" />
    </svg>
  );
}

const seasonBadge: Record<string, string> = {
  "year round": "text-green border-green/30 bg-green/10",
  winter: "text-blue-300 border-blue-300/30 bg-blue-300/10",
  summer: "text-amber border-amber/30 bg-amber/10",
};

export function BirdGallery() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden">
      {birds.map((bird) => (
        <div
          key={bird.name}
          className="bg-bg2 hover:bg-bg3 transition-colors group"
        >
          {/* Bird visual */}
          <div className="h-32 flex items-center justify-center overflow-hidden relative">
            <div className="w-32 h-32 transition-transform group-hover:scale-110 duration-300">
              <BirdSilhouette color={bird.color} accent={bird.accent} />
            </div>
          </div>
          {/* Info */}
          <div className="px-5 pb-5">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="text-sm font-medium text-text">{bird.name}</h3>
              <span
                className={`font-mono text-[9px] px-2 py-0.5 rounded-full border shrink-0 ${
                  seasonBadge[bird.season] || "text-text3 border-border"
                }`}
              >
                {bird.season}
              </span>
            </div>
            <div className="font-mono text-[10px] text-text3 italic mb-2">
              {bird.latin}
            </div>
            <p className="text-xs text-text2 leading-relaxed">{bird.fact}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
