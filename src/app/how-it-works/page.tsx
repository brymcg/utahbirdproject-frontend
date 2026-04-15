import { SectionHeader } from "@/components/SectionHeader";

const stack = [
  {
    layer: "Edge compute",
    tech: "Raspberry Pi 4",
    desc: "Runs everything — BirdNET, camera, sync service. A $35 computer sitting in the backyard.",
  },
  {
    layer: "Audio AI",
    tech: "BirdNET-Pi",
    desc: "Cornell Lab's neural network identifies species from 15-second audio chunks. Runs locally on the Pi — no cloud needed.",
  },
  {
    layer: "Microphone",
    tech: "Shure MV7",
    desc: "USB cardioid mic. Picks up birds within ~30 feet. Originally bought for a podcast that never happened.",
  },
  {
    layer: "Camera",
    tech: "Pi Camera Module 3",
    desc: "Records a 15-second video clip every time BirdNET hears a bird. 1080p, no extra driver needed.",
  },
  {
    layer: "Sync service",
    tech: "Python",
    desc: "Watches BirdNET's local database, pushes new detections to the cloud every 10 seconds.",
  },
  {
    layer: "Database",
    tech: "Supabase (Postgres)",
    desc: "Stores every detection with timestamp, species, and confidence score. Real-time subscriptions for the live feed.",
  },
  {
    layer: "Backend API",
    tech: "FastAPI",
    desc: "Deduplication, enrichment, analytics. Turns raw detections into visits, species profiles, and leaderboards.",
  },
  {
    layer: "Frontend",
    tech: "Next.js + React",
    desc: "This website. Live feed, charts, species cards, build log. Deployed on Vercel.",
  },
];

const dataFlow = [
  {
    step: "1",
    title: "Bird sings",
    detail: "A bird calls or sings within range of the microphone.",
  },
  {
    step: "2",
    title: "BirdNET listens",
    detail:
      "The AI model analyzes 15-second audio windows and identifies the species with a confidence score.",
  },
  {
    step: "3",
    title: "Camera fires",
    detail:
      "Our Python script detects the new identification and triggers a 15-second video recording.",
  },
  {
    step: "4",
    title: "Data syncs",
    detail:
      "The sync service picks up the new detection and POSTs it to our FastAPI backend on Railway.",
  },
  {
    step: "5",
    title: "Backend processes",
    detail:
      "Deduplication groups detections into visits. New species trigger SMS alerts and eBird enrichment.",
  },
  {
    step: "6",
    title: "Dashboard updates",
    detail:
      "The website receives the new visit via Supabase real-time and it pops into the live feed.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="max-w-[860px] mx-auto px-8 pb-16">
      <SectionHeader label="behind the scenes" title="How it all works." />
      <p className="text-text2 mb-12 max-w-[600px]">
        From birdsong to browser in under 30 seconds. Here&apos;s the full
        pipeline — every piece we built, wired, or configured.
      </p>

      {/* Data flow */}
      <div className="mb-16">
        <h3 className="font-mono text-[11px] tracking-[0.12em] text-amber uppercase mb-6">
          the data pipeline
        </h3>
        <div className="grid gap-px bg-border rounded-xl overflow-hidden">
          {dataFlow.map((item) => (
            <div
              key={item.step}
              className="bg-bg2 p-5 flex gap-4 items-start hover:bg-bg3 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-amber/15 border border-amber/30 flex items-center justify-center font-mono text-sm text-amber shrink-0">
                {item.step}
              </div>
              <div>
                <div className="text-[15px] font-medium text-text mb-1">
                  {item.title}
                </div>
                <div className="text-sm text-text2">{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech stack table */}
      <SectionHeader label="the full stack" title="What we&apos;re using." />
      <div className="bg-bg2 border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left font-mono text-[11px] tracking-wide text-text3 uppercase p-4">
                layer
              </th>
              <th className="text-left font-mono text-[11px] tracking-wide text-text3 uppercase p-4">
                technology
              </th>
              <th className="text-left font-mono text-[11px] tracking-wide text-text3 uppercase p-4 hidden sm:table-cell">
                what it does
              </th>
            </tr>
          </thead>
          <tbody>
            {stack.map((row) => (
              <tr key={row.layer} className="border-b border-border last:border-b-0">
                <td className="p-4 text-text font-medium whitespace-nowrap align-top">
                  {row.layer}
                </td>
                <td className="p-4 align-top">
                  <code className="font-mono text-xs text-amber bg-amber/10 px-1.5 py-0.5 rounded">
                    {row.tech}
                  </code>
                </td>
                <td className="p-4 text-text2 align-top hidden sm:table-cell">
                  {row.desc}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cornell callout */}
      <div className="mt-12 bg-bg2 border border-amber/20 rounded-xl p-6">
        <div className="font-mono text-[11px] text-amber tracking-wide uppercase mb-2">
          powered by Cornell Lab of Ornithology
        </div>
        <p className="text-sm text-text2 leading-relaxed">
          The bird identification model (BirdNET) and species data (eBird) both
          come from{" "}
          <a
            href="https://birdnet.cornell.edu"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber hover:text-amber2 underline underline-offset-2"
          >
            Cornell Lab of Ornithology
          </a>
          . Their open research makes projects like this possible. BirdNET can
          identify over 6,000 bird species worldwide and runs entirely on the
          Pi — no internet connection needed for identification.
        </p>
      </div>
    </div>
  );
}
