import { SectionHeader } from "@/components/SectionHeader";
import { PhaseCard } from "@/components/PhaseCard";
import { SpeciesCardGenerator } from "@/components/SpeciesCardGenerator";
import { HeroIllustration } from "@/components/HeroIllustration";
import { PipelineStrip } from "@/components/PipelineStrip";
import { BirdGallery } from "@/components/BirdGallery";
import Image from "next/image";
import Link from "next/link";

const phases = [
  {
    number: "1",
    title: "Breadboard weekend",
    subtitle: "Get it working on the kitchen table",
    tag: "this weekend",
    tagStyle: "now" as const,
    defaultOpen: true,
    tasks: [
      { text: "Flash Raspberry Pi OS to the SD card using Pi Imager", done: false },
      { text: "Configure WiFi and SSH headless — no keyboard or monitor needed", done: false },
      { text: "SSH into the Pi for the first time from a laptop", done: false },
      { text: "Connect the camera module ribbon cable to the CSI port", done: false },
      { text: "Plug in the Shure MV7 USB microphone", done: false },
      { text: "Run the BirdNET-Pi one-line installer", done: false },
      { text: "Pull up the BirdNET dashboard on a tablet", done: false },
      { text: "Write the camera trigger Python script", done: false },
      { text: "Get 5 confirmed bird detections in the backyard", done: false },
      { text: "Watch a video clip of an actual bird we caught", done: false },
    ],
    skills: ["linux CLI", "SSH", "Python", "electronics", "AI / ML"],
  },
  {
    number: "2",
    title: "Move it outside",
    subtitle: "Weatherproof enclosure and permanent mount",
    tag: "phase 2",
    tagStyle: "next" as const,
    tasks: [
      { text: "Mount everything in a weatherproof IP66 enclosure", done: false },
      { text: "Install heatsinks and fan so the Pi doesn't overheat in summer", done: false },
      { text: "Drill the mic port and cover it with acoustic mesh", done: false },
      { text: "Install waterproof cable glands for the power cable", done: false },
      { text: "Mount the station near the feeder or water source", done: false },
      { text: "Run unattended for a full week without touching it", done: false },
      { text: "Identify 15 unique species", done: false },
    ],
    skills: ["enclosure design", "thermal management", "weatherproofing", "systemd"],
  },
  {
    number: "3",
    title: "Live data dashboard",
    subtitle: "Real website. Real database. Built by us.",
    tag: "phase 3",
    tagStyle: "next" as const,
    tasks: [
      { text: "Set up a Supabase database to store every detection", done: false },
      { text: "Write the Pi sync service that pushes detections to the cloud every 10 seconds", done: false },
      { text: "Build the Next.js dashboard — live feed, species filter, leaderboard", done: false },
      { text: "Add an activity chart showing dawn and dusk peaks", done: false },
      { text: "Deploy the website on Vercel — get a real URL", done: false },
      { text: "Watch a new detection appear on the website in real time", done: false },
    ],
    skills: ["databases", "REST APIs", "React / Next.js", "real-time data", "web hosting"],
  },
  {
    number: "+",
    title: "Level up",
    subtitle: "Bonus missions — pick your own adventure",
    tag: "bonus",
    tagStyle: "bonus" as const,
    tasks: [
      { text: "Add an e-ink display near the back door showing the last bird detected", done: false },
      { text: "Add solar power so the station runs with no cable at all", done: false },
      { text: "Get a text notification when a new species is detected for the first time", done: false },
      { text: "Add a second close-up camera angle on the feeder", done: false },
      { text: "Identify 50 unique species total", done: false },
    ],
    skills: ["solar power", "webhooks", "advanced Python", "electronics"],
  },
];

export default function Home() {
  return (
    <div className="max-w-[860px] mx-auto px-8">
      {/* Hero */}
      <section className="pt-24 pb-16">
        <div className="animate-fade-up" style={{ animationDelay: "0.05s" }}>
          <div className="font-mono text-xs tracking-[0.12em] text-amber uppercase mb-6 flex items-center gap-3">
            Operation Bird Watcher Pi — Spring 2026
            <span className="flex-1 h-px bg-border2" />
          </div>
        </div>

        <h1
          className="font-serif text-[clamp(42px,7vw,72px)] leading-[1.05] text-text mb-6 font-normal animate-fade-up"
          style={{ animationDelay: "0.12s" }}
        >
          We&apos;re building a<br />
          <em className="text-amber italic">wildlife station</em>
          <br />
          from scratch.
        </h1>

        <p
          className="text-lg text-text2 max-w-[600px] leading-relaxed mb-10 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          A Raspberry Pi hidden in the backyard that listens for birds, films
          them, identifies the species using AI, and sends live data to a
          website we built ourselves.
        </p>

        {/* Family photo */}
        <div className="animate-fade-up mb-10" style={{ animationDelay: "0.22s" }}>
          <div className="relative rounded-xl overflow-hidden border border-border">
            <Image
              src="/family.jpeg"
              alt="The McGowan family — dad and three kids"
              width={860}
              height={480}
              className="w-full h-auto object-cover max-h-[400px]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="font-mono text-[11px] text-amber tracking-wide">
                THE CREW
              </div>
              <div className="text-sm text-text2 mt-1">
                A dad and his kids. The team behind the station.
              </div>
            </div>
          </div>
        </div>

        {/* System diagram */}
        <div className="animate-fade-up" style={{ animationDelay: "0.28s" }}>
          <HeroIllustration />
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border rounded-xl overflow-hidden mb-10 animate-fade-up"
          style={{ animationDelay: "0.32s" }}
        >
          {[
            { val: "0", label: "species detected" },
            { val: "200+", label: "Utah bird species" },
            { val: "24/7", label: "always listening" },
            { val: "$0", label: "hosting cost" },
          ].map((stat) => (
            <div key={stat.label} className="bg-bg2 px-4 py-5">
              <div className="font-serif text-[32px] text-text leading-none">
                {stat.val}
              </div>
              <div className="font-mono text-[11px] text-text3 tracking-wide mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="animate-fade-up" style={{ animationDelay: "0.35s" }}>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 bg-amber text-bg px-6 py-3 rounded-lg font-medium text-sm hover:bg-amber2 transition-colors"
          >
            See how we built it
          </Link>
          <Link
            href="/birds"
            className="inline-flex items-center gap-2 border border-border2 text-text2 px-6 py-3 rounded-lg text-sm ml-3 hover:border-text2 hover:text-text transition-all"
          >
            Meet the birds
          </Link>
        </div>
      </section>

      {/* Pipeline */}
      <section>
        <SectionHeader
          label="from birdsong to browser"
          title="How it works."
        />
        <PipelineStrip />
      </section>

      {/* Birds */}
      <section>
        <SectionHeader
          label="who we're watching for"
          title="Wasatch backyard birds."
        />
        <p className="text-sm text-text2 mb-6">
          The species we expect to detect in our Salt Lake City backyard, based on eBird data for the Wasatch Front.
        </p>
        <BirdGallery />
        <div className="mt-4 text-right">
          <Link href="/birds" className="font-mono text-xs text-amber hover:text-amber2 transition-colors">
            See all species →
          </Link>
        </div>
      </section>

      {/* Phases */}
      <section>
        <SectionHeader
          label="the plan"
          title="Four phases.<br/>One wildlife station."
        />
        <div className="flex flex-col gap-px bg-border rounded-xl overflow-hidden mb-12">
          {phases.map((phase) => (
            <PhaseCard key={phase.number} {...phase} />
          ))}
        </div>
      </section>

      {/* Species Cards */}
      <section>
        <SectionHeader label="share the build" title="Species cards." />
        <p className="text-sm text-text2 mb-6">
          Generate a shareable card for any bird we detect. Download it, post
          it, text it to grandma.
        </p>
        <SpeciesCardGenerator />
      </section>

      {/* Cornell connection */}
      <section>
        <SectionHeader label="the cornell connection" title="Built on world-class research." />
        <div className="bg-bg2 border border-border rounded-xl overflow-hidden mb-12">
          {/* Personal connection */}
          <div className="p-6 border-b border-border">
            <p className="text-text2 leading-relaxed">
              Dad has two degrees from Cornell — spent years walking past the Lab of Ornithology, where
              the research happens. Now our backyard station runs on two things Cornell built and gave
              away to the world: <span className="text-text font-medium">BirdNET</span> and{" "}
              <span className="text-text font-medium">eBird</span>. Full circle.
            </p>
          </div>

          {/* Two cards */}
          <div className="grid md:grid-cols-2 gap-px bg-border">
            <div className="bg-bg2 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-amber/10 border border-amber/25 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-amber" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12,3 Q8,3 6,6 Q4,9 4,12 Q4,18 12,21 Q20,18 20,12 Q20,9 18,6 Q16,3 12,3Z" />
                    <path d="M8,10 Q10,8 12,10 Q14,8 16,10" />
                    <path d="M8,14 Q10,16 12,14 Q14,16 16,14" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium text-text">BirdNET</div>
                  <div className="font-mono text-[10px] text-text3">Cornell Lab of Ornithology</div>
                </div>
              </div>
              <p className="text-sm text-text2 leading-relaxed mb-3">
                A deep neural network trained on hundreds of thousands of bird recordings.
                Identifies 6,000+ species from audio alone. Runs entirely on our Raspberry Pi — no
                internet needed for identification.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber/10 text-amber border border-amber/20">open source</span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber/10 text-amber border border-amber/20">runs on-device</span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber/10 text-amber border border-amber/20">6,000+ species</span>
              </div>
              <a
                href="https://birdnet.cornell.edu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 font-mono text-xs text-amber hover:text-amber2 transition-colors"
              >
                birdnet.cornell.edu →
              </a>
            </div>

            <div className="bg-bg2 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-green/10 border border-green/25 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-green" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12,3 L12,21 M3,12 L21,12" />
                    <path d="M5,6 Q12,9 19,6" />
                    <path d="M5,18 Q12,15 19,18" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium text-text">eBird</div>
                  <div className="font-mono text-[10px] text-text3">Cornell Lab of Ornithology</div>
                </div>
              </div>
              <p className="text-sm text-text2 leading-relaxed mb-3">
                The world&apos;s largest biodiversity citizen science database. Over 1 billion bird
                observations. We use their API to enrich our detections with regional sighting data,
                photos, and species info for Utah.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-green/10 text-green border border-green/20">1B+ observations</span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-green/10 text-green border border-green/20">free API</span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-green/10 text-green border border-green/20">citizen science</span>
              </div>
              <a
                href="https://ebird.org/region/US-UT"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 font-mono text-xs text-green hover:text-green2 transition-colors"
              >
                ebird.org/region/US-UT →
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="p-4 border-t border-border bg-bg3/50">
            <p className="font-mono text-[11px] text-text3 text-center tracking-wide">
              Both tools are free, open, and built by researchers at Cornell University in Ithaca, NY.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="font-serif text-[28px] text-text mb-4">
          Follow the build.
        </h2>
        <p className="text-text2 mb-8 max-w-md mx-auto">
          We&apos;re documenting every step — the wins, the bugs, the birds.
          Check the build log to see where we are.
        </p>
        <Link
          href="/build-log"
          className="inline-flex items-center gap-2 bg-amber text-bg px-6 py-3 rounded-lg font-medium text-sm hover:bg-amber2 transition-colors"
        >
          Read the build log
        </Link>
      </section>
    </div>
  );
}
