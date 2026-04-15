export function Footer() {
  return (
    <footer className="border-t border-border mt-8 relative z-1">
      <div className="max-w-[860px] mx-auto px-8 py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="font-mono text-xs text-text3">
          McGowan Family — Salt Lake City, Utah — Spring 2026
        </div>
        <div className="flex gap-6">
          <a
            href="https://github.com/mcguirepr89/BirdNET-Pi"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-text3 hover:text-amber transition-colors"
          >
            BirdNET-Pi
          </a>
          <a
            href="https://ebird.org/region/US-UT"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-text3 hover:text-amber transition-colors"
          >
            eBird Utah
          </a>
          <a
            href="https://birdnet.cornell.edu"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-text3 hover:text-amber transition-colors"
          >
            Cornell Lab
          </a>
        </div>
      </div>
    </footer>
  );
}
