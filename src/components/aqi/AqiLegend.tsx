"use client";

import { AQI_CATEGORIES } from "@/lib/constants";

/**
 * Compact horizontal legend showing the EPA AQI colour scale.
 * Cyberpunk styled with neon glow on each segment.
 */
export default function AqiLegend() {
  return (
    <div className="cyber-glass p-4">
      <h3
        className="text-sm font-semibold mb-3 uppercase tracking-wider neon-text-cyan"
        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
      >
        AQI Scale
      </h3>

      {/* Colour bar with neon glow */}
      <div className="flex w-full h-5 rounded-lg overflow-hidden mb-3 gap-[2px]">
        {AQI_CATEGORIES.map((cat) => (
          <div
            key={cat.label}
            className="flex-1 relative group cursor-default transition-all duration-200 hover:flex-[1.3]"
            style={{
              backgroundColor: cat.color,
              boxShadow: `0 0 6px ${cat.color}50, 0 0 12px ${cat.color}25`,
            }}
            title={`${cat.label} (${cat.range[0]}–${cat.range[1]})`}
          >
            {/* Hover overlay */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                boxShadow: `inset 0 0 15px ${cat.color}80, 0 0 10px ${cat.color}60`,
              }}
            />
          </div>
        ))}
      </div>

      {/* Labels beneath */}
      <div className="flex w-full">
        {AQI_CATEGORIES.map((cat) => (
          <div key={cat.label} className="flex-1 text-center">
            <span
              className="block text-[10px] leading-tight opacity-40"
              style={{
                color: cat.color,
                fontFamily: "var(--font-jetbrains), monospace",
              }}
            >
              {cat.range[0]}–{cat.range[1]}
            </span>
            <span
              className="block text-[10px] leading-tight font-medium mt-0.5"
              style={{ color: "#b0b0c0" }}
            >
              {cat.label.split(" ").slice(0, 2).join(" ")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
