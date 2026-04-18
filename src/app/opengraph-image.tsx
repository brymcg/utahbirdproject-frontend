import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Utah Bird Project — AI-powered backyard wildlife station";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadGoogleFont(family: string, weight = 400) {
  const url = `https://fonts.googleapis.com/css?family=${encodeURIComponent(
    family,
  )}:${weight}`;
  const css = await fetch(url, {
    headers: { "User-Agent": "Wget/1.21.3" },
  }).then((r) => r.text());
  const match = css.match(/src: url\((https:\/\/[^)]+\.ttf)\)/);
  if (!match) throw new Error(`No TTF URL for ${family}`);
  return fetch(match[1]).then((r) => r.arrayBuffer());
}

export default async function OpengraphImage() {
  const [serifFont, monoFont] = await Promise.all([
    loadGoogleFont("Instrument Serif"),
    loadGoogleFont("DM Mono", 500),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(ellipse at top right, #1e271f 0%, #0f1410 60%)",
          color: "#e8ead6",
          position: "relative",
        }}
      >
        {/* subtle grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* header row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontFamily: "DM Mono",
            fontSize: 20,
            letterSpacing: 3,
            color: "#d4a043",
            textTransform: "uppercase",
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#d4a043",
            }}
          />
          Salt Lake City · 40.76°N
        </div>

        {/* bird + title row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 40,
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                fontFamily: "Instrument Serif",
                fontSize: 128,
                lineHeight: 1,
                color: "#e8ead6",
                letterSpacing: -2,
              }}
            >
              Utah Bird
            </div>
            <div
              style={{
                fontFamily: "Instrument Serif",
                fontSize: 128,
                lineHeight: 1,
                color: "#d4a043",
                fontStyle: "italic",
                letterSpacing: -2,
              }}
            >
              Project
            </div>
          </div>

          {/* bird silhouette */}
          <svg
            width="260"
            height="260"
            viewBox="0 0 260 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="130"
              cy="130"
              r="118"
              stroke="#d4a043"
              strokeWidth="2"
              strokeDasharray="4 8"
              opacity="0.5"
            />
            <circle
              cx="130"
              cy="130"
              r="80"
              stroke="#4caf6e"
              strokeWidth="1.5"
              opacity="0.35"
            />
            {/* songbird on branch */}
            <path
              d="M40 180 Q120 170 220 175"
              stroke="#5a6155"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M95 175 L90 195 M105 175 L103 198 M115 174 L116 200"
              stroke="#5a6155"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* body */}
            <path
              d="M110 155 Q95 135 110 120 Q135 105 165 115 Q185 125 180 145 Q175 165 150 170 Q125 172 110 155 Z"
              fill="#d4a043"
            />
            {/* wing */}
            <path
              d="M135 130 Q150 120 175 130 Q180 145 170 155 Q155 160 140 155 Q130 145 135 130 Z"
              fill="#f0bb5f"
            />
            {/* head */}
            <circle cx="170" cy="120" r="18" fill="#d4a043" />
            {/* beak */}
            <path d="M186 118 L202 120 L186 124 Z" fill="#e8ead6" />
            {/* eye */}
            <circle cx="175" cy="117" r="2.5" fill="#0f1410" />
            {/* tail */}
            <path
              d="M108 145 L85 140 L95 155 L80 158 L105 162 Z"
              fill="#f0bb5f"
            />
          </svg>
        </div>

        {/* footer row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontFamily: "DM Mono",
              fontSize: 22,
              color: "#8a9180",
              maxWidth: 720,
              lineHeight: 1.4,
            }}
          >
            A Raspberry Pi in the backyard that listens for birds, films them,
            and identifies the species with AI.
          </div>
          <div
            style={{
              fontFamily: "DM Mono",
              fontSize: 18,
              color: "#d4a043",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            utahbirdproject.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: serifFont, style: "normal" },
        { name: "DM Mono", data: monoFont, style: "normal" },
      ],
    },
  );
}
