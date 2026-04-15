import { SectionHeader } from "@/components/SectionHeader";

const birds = [
  {
    name: "American Robin",
    type: "thrush",
    season: "year round",
    description:
      "The classic backyard bird. One of the first to sing at dawn and last to stop at dusk. Look for them pulling worms from the lawn.",
  },
  {
    name: "Black-capped Chickadee",
    type: "tit",
    season: "year round",
    description:
      "Tiny, fearless, and loud. Their \"chick-a-dee-dee-dee\" call is one of the most recognizable sounds in a Utah backyard.",
  },
  {
    name: "House Finch",
    type: "finch",
    season: "year round",
    description:
      "Males have a bright red head and chest. They love sunflower seeds and will dominate any feeder they find.",
  },
  {
    name: "Dark-eyed Junco",
    type: "sparrow",
    season: "winter",
    description:
      "\"Snowbirds\" — they show up when it gets cold and forage on the ground under feeders. Slate-gray with a white belly flash.",
  },
  {
    name: "Western Scrub-Jay",
    type: "corvid",
    season: "year round",
    description:
      "Bold, blue, and smart. They cache food for later and can remember thousands of hiding spots. Corvids are incredible.",
  },
  {
    name: "Cooper's Hawk",
    type: "accipiter",
    season: "year round",
    description:
      "The bird that hunts other birds. If your feeder goes quiet suddenly, there's probably a Cooper's Hawk nearby.",
  },
  {
    name: "Pine Siskin",
    type: "finch",
    season: "winter irruption",
    description:
      "Streaky brown finches that invade in unpredictable waves. Some winters we get hundreds, some winters none.",
  },
  {
    name: "Yellow Warbler",
    type: "warbler",
    season: "summer",
    description:
      "Bright yellow and constantly moving through the branches. One of the first migratory warblers to arrive in spring along the Wasatch.",
  },
  {
    name: "Downy Woodpecker",
    type: "woodpecker",
    season: "year round",
    description:
      "The smallest woodpecker in North America. Listen for their rapid drumming on dead branches — that's how they find insects.",
  },
  {
    name: "Northern Flicker",
    type: "woodpecker",
    season: "year round",
    description:
      "A ground-feeding woodpecker — unusual for the family. Salmon-red underwings flash when they fly. Common along the Wasatch.",
  },
  {
    name: "Black-billed Magpie",
    type: "corvid",
    season: "year round",
    description:
      "Unmistakable black and white with an iridescent blue-green tail. Loud, social, and everywhere in the Salt Lake Valley.",
  },
  {
    name: "Lesser Goldfinch",
    type: "finch",
    season: "summer",
    description:
      "Tiny, bright yellow finches that love thistle feeders. Males have a glossy black cap. Listen for their buzzy, warbling song.",
  },
];

const seasonColors: Record<string, string> = {
  "year round": "text-green border-green/30 bg-green/10",
  winter: "text-blue-300 border-blue-300/30 bg-blue-300/10",
  summer: "text-amber border-amber/30 bg-amber/10",
  "winter irruption": "text-purple-300 border-purple-300/30 bg-purple-300/10",
};

export default function BirdsPage() {
  return (
    <div className="max-w-[860px] mx-auto px-8 pb-16">
      <SectionHeader
        label="who to watch for"
        title="Wasatch backyard birds."
      />
      <p className="text-text2 mb-8 max-w-[600px]">
        These are the species we expect to detect in our Salt Lake City
        backyard, based on eBird data for the Wasatch Front region. The AI
        model (BirdNET, from Cornell Lab) can identify over 6,000 species
        worldwide — but these are the locals.
      </p>

      <div className="flex flex-col gap-px bg-border rounded-xl overflow-hidden">
        {birds.map((bird) => (
          <div
            key={bird.name}
            className="bg-bg2 p-6 hover:bg-bg3 transition-colors"
          >
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <h3 className="text-base font-medium text-text">
                  {bird.name}
                </h3>
                <div className="font-mono text-[11px] text-text3 mt-0.5">
                  {bird.type}
                </div>
              </div>
              <span
                className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border shrink-0 ${
                  seasonColors[bird.season] || "text-text3 border-border"
                }`}
              >
                {bird.season}
              </span>
            </div>
            <p className="text-sm text-text2 leading-relaxed">
              {bird.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
