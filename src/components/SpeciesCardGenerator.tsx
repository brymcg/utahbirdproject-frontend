"use client";

import { useRef, useEffect, useState } from "react";

const SPECIES = [
  "American Robin",
  "Black-capped Chickadee",
  "House Finch",
  "Dark-eyed Junco",
  "Western Scrub-Jay",
  "Cooper's Hawk",
  "Pine Siskin",
  "Yellow Warbler",
  "Downy Woodpecker",
];

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCard(
  canvas: HTMLCanvasElement,
  species: string,
  confidence: number
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = 1080,
    H = 1080;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#0f1410";
  ctx.fillRect(0, 0, W, H);

  // grid
  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 54) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y < H; y += 54) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // amber accent bar
  ctx.fillStyle = "#d4a043";
  ctx.fillRect(80, 80, 6, 200);

  // eyebrow
  ctx.font = '500 28px "DM Mono", monospace';
  ctx.fillStyle = "#d4a043";
  ctx.fillText("BIRD DETECTED / WASATCH, UTAH", 112, 130);

  // divider
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(112, 158);
  ctx.lineTo(W - 80, 158);
  ctx.stroke();

  // species name
  ctx.font = '400 96px "Instrument Serif", serif';
  ctx.fillStyle = "#e8ead6";
  const words = species.split(" ");
  if (words.length >= 2) {
    ctx.fillText(words[0], 112, 280);
    ctx.fillText(words.slice(1).join(" "), 112, 390);
  } else {
    ctx.fillText(species, 112, 340);
  }

  // confidence pill
  const pillX = 112,
    pillY = 440,
    pillW = 220,
    pillH = 56;
  ctx.fillStyle = "rgba(212,160,67,0.15)";
  roundRect(ctx, pillX, pillY, pillW, pillH, 28);
  ctx.fill();
  ctx.strokeStyle = "rgba(212,160,67,0.35)";
  ctx.lineWidth = 1.5;
  roundRect(ctx, pillX, pillY, pillW, pillH, 28);
  ctx.stroke();

  ctx.font = '500 26px "DM Mono", monospace';
  ctx.fillStyle = "#d4a043";
  ctx.fillText(confidence + "% confidence", pillX + 24, pillY + 37);

  // large decorative confidence
  ctx.font = '400 280px "Instrument Serif", serif';
  ctx.fillStyle = "rgba(212,160,67,0.06)";
  ctx.textAlign = "right";
  ctx.fillText(confidence + "%", W - 80, H - 100);
  ctx.textAlign = "left";

  // bottom metadata
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  ctx.font = '400 26px "DM Mono", monospace';
  ctx.fillStyle = "#5a6155";
  ctx.fillText("McGowan Family Bird Watcher Pi", 112, H - 130);
  ctx.fillStyle = "#3a4035";
  ctx.fillText(
    dateStr.toUpperCase() + "  \u00b7  SALT LAKE CITY, UT",
    112,
    H - 90
  );

  // border
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 2;
  roundRect(ctx, 4, 4, W - 8, H - 8, 16);
  ctx.stroke();
}

export function SpeciesCardGenerator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [species, setSpecies] = useState(SPECIES[0]);
  const [confidence, setConfidence] = useState(94);

  useEffect(() => {
    if (canvasRef.current) drawCard(canvasRef.current, species, confidence);
  }, [species, confidence]);

  function download() {
    if (!canvasRef.current) return;
    drawCard(canvasRef.current, species, confidence);
    const slug = species.replace(/\s+/g, "-").toLowerCase();
    const a = document.createElement("a");
    a.download = `bwp-${slug}.png`;
    a.href = canvasRef.current.toDataURL("image/png");
    a.click();
  }

  return (
    <div className="bg-bg2 border border-border rounded-xl p-6">
      <div className="flex gap-2.5 mb-6 flex-wrap items-center">
        <select
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
          className="bg-bg3 border border-border2 text-text px-3 py-2 rounded-lg font-sans text-sm flex-1 min-w-[200px]"
        >
          {SPECIES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          type="number"
          min={50}
          max={100}
          value={confidence}
          onChange={(e) => setConfidence(parseInt(e.target.value) || 94)}
          className="w-20 bg-bg3 border border-border2 text-text px-3 py-2 rounded-lg font-sans text-sm"
          placeholder="conf %"
        />
        <button
          onClick={() => {
            if (canvasRef.current)
              drawCard(canvasRef.current, species, confidence);
          }}
          className="bg-amber text-bg px-4 py-2 rounded-lg font-sans text-sm font-medium hover:bg-amber2 transition-colors whitespace-nowrap cursor-pointer"
        >
          Generate card
        </button>
        <button
          onClick={download}
          className="bg-transparent text-text2 border border-border2 px-4 py-2 rounded-lg font-sans text-sm hover:border-text2 hover:text-text transition-all whitespace-nowrap cursor-pointer"
        >
          Download
        </button>
      </div>
      <div className="flex justify-center">
        <canvas
          ref={canvasRef}
          width={1080}
          height={1080}
          className="rounded-xl max-w-full"
          style={{ width: 340, height: 340 }}
        />
      </div>
    </div>
  );
}
