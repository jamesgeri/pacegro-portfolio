"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type PillarKey = "finance" | "technology" | "growth";

const PILLARS: Record<
  PillarKey,
  {
    index: string;
    label: string;
    caption: string;
    coordinate: string;
  }
> = {
  finance: {
    index: "01",
    label: "Finance",
    caption: "Structural rigor across reporting, cash architecture, and executive strategy.",
    coordinate: "FOUNDATION LAYER · 30° ISO",
  },
  technology: {
    index: "02",
    label: "Technology",
    caption: "Connected ERP systems and practical AI workflows engineered to scale.",
    coordinate: "SYSTEMS CONDUIT · SYNCED",
  },
  growth: {
    index: "03",
    label: "Growth",
    caption: "Compounding margin clarity and durable operating velocity.",
    coordinate: "TRAJECTORY VECTOR · ACTIVE",
  },
};

export function HeroVisual() {
  const [active, setActive] = useState<PillarKey>("growth");
  const current = PILLARS[active];

  const isFinance = active === "finance";
  const isTech = active === "technology";
  const isGrowth = active === "growth";

  return (
    <div className="relative border border-[#D4E4DD] border-t-2 border-t-[#047857] bg-[#F2F7F5]">
      {/* Architectural registration crosshairs */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[5px] -top-[6px] font-mono text-[10px] leading-none text-[#047857] select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[5px] -top-[6px] font-mono text-[10px] leading-none text-[#047857] select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[5px] -left-[5px] font-mono text-[10px] leading-none text-[#0A0A0A]/45 select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[5px] -right-[5px] font-mono text-[10px] leading-none text-[#0A0A0A]/45 select-none"
      >
        +
      </span>

      {/* Top metadata strip */}
      <div className="flex items-center justify-between border-b border-[#E5E5E5] bg-white px-5 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]">
          PACEGRO {"//"} ARCHITECTURE
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#047857]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#047857] animate-pg-beacon"
            aria-hidden="true"
          />
          {current.coordinate}
        </span>
      </div>

      {/* Isometric Hexagonal Geometry echoing the PG monogram with confident emerald depth */}
      <div className="relative bg-white px-4 py-6 sm:px-8 sm:py-8">
        <svg
          viewBox="0 0 480 340"
          className="h-[260px] w-full sm:h-[310px]"
          role="img"
          aria-label="Abstract isometric geometric architecture representing Finance, Technology, and Growth"
        >
          <defs>
            <linearGradient id="pgEmeraldFacet" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#047857" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0.03" />
            </linearGradient>
            <linearGradient id="pgGrowthGlow" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#047857" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0.22" />
            </linearGradient>
          </defs>

          {/* Subtle 30-degree isometric guide lattice */}
          <g stroke="#0A0A0A" strokeOpacity="0.07" strokeWidth="1">
            <polygon
              points="240,22 382,104 382,236 240,318 98,236 98,104"
              fill="none"
            />
            <polygon
              points="240,58 350,122 350,218 240,282 130,218 130,122"
              fill="none"
              strokeDasharray="3 5"
            />
            <line x1="240" y1="22" x2="240" y2="318" />
            <line x1="98" y1="104" x2="382" y2="236" />
            <line x1="382" y1="104" x2="98" y2="236" />
          </g>

          {/* Soft emerald architectural prism facet */}
          <polygon
            points="240,72 338,128 240,184 142,128"
            fill="url(#pgEmeraldFacet)"
            opacity={isGrowth || isTech ? 1 : 0.45}
          />

          {/* LAYER 01 — FINANCE: Foundational isometric prism plane */}
          <g
            className="transition-opacity duration-300"
            opacity={isFinance ? 1 : 0.48}
          >
            <polygon
              points="240,188 338,244 240,300 142,244"
              fill={isFinance ? "url(#pgGrowthGlow)" : "#F2F7F5"}
              stroke={isFinance ? "#047857" : "#0A0A0A"}
              strokeWidth={isFinance ? "1.8" : "1"}
            />
            <polyline
              points="166,230 240,272 314,230"
              fill="none"
              stroke={isFinance ? "#047857" : "#0A0A0A"}
              strokeWidth={isFinance ? "1.5" : "0.9"}
              strokeOpacity="0.75"
            />
            <polyline
              points="190,216 240,245 290,216"
              fill="none"
              stroke="#0A0A0A"
              strokeWidth="1"
              strokeOpacity="0.45"
            />
          </g>

          {/* LAYER 02 — TECHNOLOGY: Interlocking isometric conduits & geometric frame */}
          <g
            className="transition-opacity duration-300"
            opacity={isTech ? 1 : 0.62}
          >
            <polygon
              points="240,72 338,128 338,212 240,268 142,212 142,128"
              fill="none"
              stroke="#0A0A0A"
              strokeWidth={isTech ? "2" : "1.3"}
            />
            <path
              d="M 142 170 L 240 114 L 308 153 L 308 196 L 240 235 L 172 196"
              fill="none"
              stroke={isTech ? "#047857" : "#0A0A0A"}
              strokeWidth={isTech ? "2.1" : "1.25"}
              strokeLinejoin="miter"
            />
            <path
              d="M 142 212 L 240 156 L 338 100"
              fill="none"
              stroke={isTech ? "#047857" : "#0A0A0A"}
              strokeWidth={isTech ? "2.2" : "1.25"}
              strokeDasharray="6 18"
              className="animate-pg-flow"
            />
            {[
              [142, 128],
              [240, 72],
              [338, 128],
              [338, 212],
              [240, 268],
              [142, 212],
              [240, 156],
            ].map(([cx, cy], idx) => (
              <rect
                key={idx}
                x={cx - 3.5}
                y={cy - 3.5}
                width="7"
                height="7"
                fill={idx === 6 || (isTech && idx % 2 === 1) ? "#047857" : "#FFFFFF"}
                stroke={idx === 6 ? "#047857" : "#0A0A0A"}
                strokeWidth="1.5"
              />
            ))}
          </g>

          {/* LAYER 03 — GROWTH: Confident emerald ascending isometric trajectory */}
          <g
            className="transition-opacity duration-300"
            opacity={isGrowth ? 1 : 0.78}
          >
            {/* Subtle shaded growth wedge beneath trajectory */}
            <polygon
              points="110,250 176,212 176,182 240,146 240,118 364,46 364,120 240,192 110,268"
              fill="url(#pgGrowthGlow)"
              opacity={isGrowth ? 0.7 : 0.3}
            />
            <path
              d="M 110 250 L 176 212 L 176 182 L 240 146 L 240 118 L 364 46"
              fill="none"
              stroke="#047857"
              strokeWidth={isGrowth ? "2.8" : "2"}
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            <path
              d="M 110 250 L 176 212 L 176 182 L 240 146 L 240 118 L 364 46"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="1.6"
              strokeDasharray="6 42"
              className="animate-pg-flow"
            />
            <polyline
              points="345,45 364,46 356,63"
              fill="none"
              stroke="#047857"
              strokeWidth={isGrowth ? "2.8" : "2"}
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            <circle
              cx="364"
              cy="46"
              r="11"
              fill="#047857"
              fillOpacity="0.18"
              className="animate-pg-beacon"
            />
            <circle cx="364" cy="46" r="3.5" fill="#047857" />
          </g>

          {/* Technical coordinates */}
          <g
            fontFamily="var(--font-jetbrains-mono), monospace"
            fontSize="9.5"
            fill="#525252"
            letterSpacing="0.12em"
          >
            <text x="16" y="324">FIG. 01 — INTEGRATED OPERATING MODEL</text>
            <text x="464" y="324" textAnchor="end" fill="#047857">
              {current.index} / 03
            </text>
          </g>
        </svg>
      </div>

      {/* Caption strip */}
      <div
        id={`hero-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`hero-tab-${active}`}
        className="flex items-center justify-between gap-4 border-t border-[#D4E4DD] bg-[#F2F7F5] px-5 py-4"
      >
        <p className="min-h-[40px] text-xs leading-relaxed text-[#0A0A0A]/80">
          {current.caption}
        </p>
        <Link
          href={`/services/${active}`}
          className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#047857] underline-offset-4 hover:underline"
        >
          Explore
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>

      {/* Interactive 3-pillar switcher with confident emerald active state */}
      <div
        role="tablist"
        aria-label="Pacegro core pillars"
        className="grid grid-cols-3 divide-x divide-[#D4E4DD] border-t border-[#D4E4DD] bg-white"
      >
        {(["finance", "technology", "growth"] as const).map((key) => {
          const item = PILLARS[key];
          const selected = active === key;
          return (
            <button
              key={key}
              type="button"
              id={`hero-tab-${key}`}
              aria-controls={`hero-panel-${key}`}
              tabIndex={selected ? 0 : -1}
              onKeyDown={(e) => {
                const keys: PillarKey[] = ["finance", "technology", "growth"];
                const i = keys.indexOf(key);
                if (e.key === "ArrowRight") {
                  const nextKey = keys[(i + 1) % keys.length];
                  setActive(nextKey);
                  document.getElementById(`hero-tab-${nextKey}`)?.focus();
                } else if (e.key === "ArrowLeft") {
                  const prevKey = keys[(i - 1 + keys.length) % keys.length];
                  setActive(prevKey);
                  document.getElementById(`hero-tab-${prevKey}`)?.focus();
                }
              }}
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(key)}
              className={`group flex cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors ${
                selected
                  ? "bg-[#047857] text-white"
                  : "bg-white text-[#525252] hover:bg-[#F2F7F5] hover:text-[#047857]"
              }`}
            >
              <span className="font-mono text-[10px] tracking-[0.12em] opacity-80">
                {item.index}
              </span>
              <span className="font-display text-xs font-medium tracking-wide uppercase">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
