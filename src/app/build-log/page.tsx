import { SectionHeader } from "@/components/SectionHeader";

interface LogEntry {
  date: string;
  author: string;
  title: string;
  body: string;
  tag: "milestone" | "build" | "idea";
}

const entries: LogEntry[] = [
  {
    date: "Apr 13, 2026",
    author: "Bryan",
    title: "Project kickoff — hardware ordered",
    body: "CanaKit Pi 4 2GB and Camera Module 3 ordered. Using the Shure MV7 from the studio for audio. Goal: working bird detector in the backyard by Sunday night.",
    tag: "milestone",
  },
  {
    date: "Apr 13, 2026",
    author: "Bryan",
    title: "The website is alive",
    body: "Deployed the project site to Vercel. It's basic right now but it gives us a home base to document everything. The kids can check utahbirdproject.com and see our progress.",
    tag: "build",
  },
  {
    date: "Coming soon",
    author: "The kids",
    title: "First boot",
    body: "SSH'd into the Pi for the first time. It works. We're in.",
    tag: "build",
  },
  {
    date: "Coming soon",
    author: "Everyone",
    title: "First detection",
    body: "The moment BirdNET hears its first bird in the Wasatch. This is the one we're all waiting for.",
    tag: "milestone",
  },
  {
    date: "Coming soon",
    author: "The kids",
    title: "First video clip",
    body: "The camera caught something. Time to see if it's actually a bird or just the neighbor's cat.",
    tag: "milestone",
  },
];

const tagStyles = {
  milestone: "bg-amber/12 text-amber border border-amber/25",
  build: "bg-white/4 text-text3 border border-border",
  idea: "bg-green/10 text-green border border-green/20",
};

export default function BuildLogPage() {
  return (
    <div className="max-w-[860px] mx-auto px-8 pb-16">
      <SectionHeader label="build in public" title="Build log." />
      <p className="text-text2 mb-8 max-w-[600px]">
        Every step documented — the wins, the fails, the weird bugs. This is a
        family project, so entries come from dad and the kids.
      </p>

      {/* Timeline */}
      <div className="relative">
        {/* vertical line */}
        <div className="absolute left-[79px] top-0 bottom-0 w-px bg-border hidden sm:block" />

        <div className="flex flex-col gap-6">
          {entries.map((entry, i) => (
            <div key={i} className="flex gap-6 group">
              {/* date column */}
              <div className="hidden sm:block w-[60px] shrink-0 text-right">
                <div className="font-mono text-[11px] text-text3 leading-snug pt-1">
                  {entry.date.split(",")[0]}
                  {entry.date.includes(",") && (
                    <>
                      <br />
                      {entry.date.split(",")[1]?.trim()}
                    </>
                  )}
                </div>
              </div>

              {/* dot */}
              <div className="hidden sm:flex items-start pt-2 shrink-0">
                <div
                  className={`w-2.5 h-2.5 rounded-full border-2 ${
                    entry.tag === "milestone"
                      ? "bg-amber border-amber"
                      : "bg-bg border-border2"
                  }`}
                />
              </div>

              {/* card */}
              <div className="flex-1 bg-bg2 border border-border rounded-xl p-5 hover:bg-bg3 transition-colors">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <div className="font-mono text-[11px] text-amber">
                    {entry.author}
                  </div>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${tagStyles[entry.tag]}`}
                  >
                    {entry.tag}
                  </span>
                </div>
                <div className="sm:hidden font-mono text-[11px] text-text3 mb-2">
                  {entry.date}
                </div>
                <h3 className="text-[15px] font-medium text-text mb-1.5">
                  {entry.title}
                </h3>
                <p className="text-sm text-text2 leading-relaxed">
                  {entry.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
