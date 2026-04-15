const steps = [
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
        {/* Musical note / sound */}
        <circle cx="16" cy="16" r="14" stroke="#d4a043" strokeWidth="1" opacity="0.3" />
        <path d="M12,22 L12,10 L22,8 L22,18" stroke="#d4a043" strokeWidth="1.5" fill="none" />
        <circle cx="12" cy="22" r="3" fill="#d4a043" opacity="0.6" />
        <circle cx="22" cy="18" r="3" fill="#d4a043" opacity="0.6" />
      </svg>
    ),
    label: "Bird sings",
    detail: "Sound travels to mic",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
        <circle cx="16" cy="16" r="14" stroke="#d4a043" strokeWidth="1" opacity="0.3" />
        {/* Microphone */}
        <rect x="12" y="7" width="8" height="14" rx="4" fill="none" stroke="#d4a043" strokeWidth="1.5" />
        <path d="M9,18 Q9,25 16,25 Q23,25 23,18" fill="none" stroke="#d4a043" strokeWidth="1.5" />
        <line x1="16" y1="25" x2="16" y2="28" stroke="#d4a043" strokeWidth="1.5" />
      </svg>
    ),
    label: "Mic captures",
    detail: "15-sec audio chunks",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
        <circle cx="16" cy="16" r="14" stroke="#4caf6e" strokeWidth="1" opacity="0.3" />
        {/* Brain / AI */}
        <circle cx="16" cy="14" r="7" fill="none" stroke="#4caf6e" strokeWidth="1.5" />
        <path d="M11,14 Q13,10 16,12 Q19,10 21,14" stroke="#4caf6e" strokeWidth="1" fill="none" />
        <path d="M11,14 Q13,18 16,16 Q19,18 21,14" stroke="#4caf6e" strokeWidth="1" fill="none" />
        <text x="16" y="27" textAnchor="middle" fill="#4caf6e" fontSize="5" fontFamily="monospace">AI</text>
      </svg>
    ),
    label: "BirdNET IDs",
    detail: "Species + confidence",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
        <circle cx="16" cy="16" r="14" stroke="#d4a043" strokeWidth="1" opacity="0.3" />
        {/* Camera */}
        <rect x="8" y="11" width="16" height="12" rx="2" fill="none" stroke="#d4a043" strokeWidth="1.5" />
        <circle cx="16" cy="17" r="4" fill="none" stroke="#d4a043" strokeWidth="1.5" />
        <rect x="13" y="8" width="6" height="3" rx="1" fill="none" stroke="#d4a043" strokeWidth="1" />
      </svg>
    ),
    label: "Camera fires",
    detail: "15-sec video clip",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
        <circle cx="16" cy="16" r="14" stroke="#d4a043" strokeWidth="1" opacity="0.3" />
        {/* Cloud / Upload */}
        <path d="M10,20 Q7,20 7,17 Q7,14 10,13 Q10,9 16,9 Q22,9 22,13 Q25,14 25,17 Q25,20 22,20Z" fill="none" stroke="#d4a043" strokeWidth="1.5" />
        <path d="M16,16 L16,24 M13,19 L16,16 L19,19" stroke="#d4a043" strokeWidth="1.5" />
      </svg>
    ),
    label: "Data syncs",
    detail: "Pi → cloud database",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
        <circle cx="16" cy="16" r="14" stroke="#4caf6e" strokeWidth="1" opacity="0.3" />
        {/* Screen */}
        <rect x="7" y="8" width="18" height="13" rx="2" fill="none" stroke="#4caf6e" strokeWidth="1.5" />
        <line x1="13" y1="21" x2="19" y2="21" stroke="#4caf6e" strokeWidth="1.5" />
        <line x1="16" y1="21" x2="16" y2="24" stroke="#4caf6e" strokeWidth="1.5" />
        <line x1="12" y1="24" x2="20" y2="24" stroke="#4caf6e" strokeWidth="1" />
        {/* Content dot */}
        <circle cx="16" cy="14" r="1.5" fill="#4caf6e" opacity="0.6" />
      </svg>
    ),
    label: "You see it",
    detail: "Live on the dashboard",
  },
];

export function PipelineStrip() {
  return (
    <div className="bg-bg2 border border-border rounded-xl p-6 overflow-x-auto">
      <div className="flex items-start min-w-[600px]">
        {steps.map((step, i) => (
          <div key={step.label} className="flex items-start flex-1">
            <div className="flex flex-col items-center text-center flex-1">
              <div className="mb-2">{step.icon}</div>
              <div className="text-xs font-medium text-text mb-0.5">
                {step.label}
              </div>
              <div className="font-mono text-[10px] text-text3">
                {step.detail}
              </div>
            </div>
            {i < steps.length - 1 && (
              <div className="flex items-center pt-4 px-1 shrink-0">
                <svg width="24" height="8" viewBox="0 0 24 8" className="text-text3 opacity-40">
                  <path d="M0,4 L18,4 M14,1 L18,4 L14,7" stroke="currentColor" strokeWidth="1" fill="none" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
