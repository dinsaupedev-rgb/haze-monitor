"use client";

import type { PollutantReading } from "@/lib/types";
import { POLLUTANTS } from "@/lib/constants";

interface PollutantCardProps {
  reading: PollutantReading;
  dominantPollutant?: string;
  className?: string;
}

/**
 * Returns a bar color & width based on how high the pollutant value is
 * relative to typical EPA breakpoints for that pollutant.
 */
function getBarMeta(name: string, value: number): { color: string; width: string } {
  // Rough thresholds per pollutant (µg/m³ for pm*, ppb for gas)
  const thresholds: Record<string, number[]> = {
    pm25: [12, 35.4, 55.4, 150.4],
    pm10: [54, 154, 254, 354],
    o3: [54, 70, 85, 105],
    no2: [53, 100, 360, 649],
    so2: [35, 75, 185, 304],
    co: [4.4, 9.4, 12.4, 15.4],
  };

  const colors = ["#39ff14", "#f0ff00", "#ff7e00", "#ff0040", "#b400ff"];
  const t = thresholds[name] ?? thresholds.pm25;

  let colorIdx = 0;
  for (let i = t.length - 1; i >= 0; i--) {
    if (value > t[i]) {
      colorIdx = i + 1;
      break;
    }
  }

  const pct = Math.min(100, Math.round((value / (t[t.length - 1] * 1.5)) * 100));
  return { color: colors[Math.min(colorIdx, colors.length - 1)], width: `${Math.max(4, pct)}%` };
}

export default function PollutantCard({ reading, dominantPollutant, className = "" }: PollutantCardProps) {
  const isDominant = dominantPollutant === reading.name;
  const { color: barColor, width: barWidth } = getBarMeta(reading.name, reading.value);

  return (
    <div
      className={`rounded-xl p-4 transition-all duration-300 hover:scale-[1.02] ${
        isDominant ? "neon-glow-cyan-intense" : "neon-glow-cyan"
      } ${className}`}
      style={{
        backgroundColor: isDominant
          ? "rgba(0, 240, 255, 0.06)"
          : "rgba(13, 13, 26, 0.7)",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Dominant indicator badge */}
      {isDominant && (
        <div
          className="inline-flex items-center gap-1 mb-2 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest animate-neon-pulse"
          style={{
            backgroundColor: "rgba(0, 240, 255, 0.1)",
            border: "1px solid rgba(0, 240, 255, 0.4)",
            color: "#00f0ff",
            textShadow: "0 0 6px rgba(0, 240, 255, 0.5)",
            fontFamily: "var(--font-jetbrains), monospace",
          }}
        >
          ● Dominant
        </div>
      )}

      {/* Header: abbreviation + full name */}
      <div className="flex items-baseline gap-2 mb-2">
        <span
          className="text-sm font-bold uppercase tracking-wide"
          style={{
            color: isDominant ? "#00f0ff" : "#e0e0e0",
            textShadow: isDominant ? "0 0 6px rgba(0, 240, 255, 0.4)" : "none",
          }}
        >
          {reading.name}
        </span>
        <span className="text-xs opacity-50 truncate" style={{ color: "#8b8ba0" }}>
          {reading.fullName}
        </span>
      </div>

      {/* Value + unit */}
      <div className="mb-3">
        <span
          className="text-2xl font-semibold"
          style={{
            color: "#ffffff",
            fontFamily: "var(--font-jetbrains), monospace",
            textShadow: "0 0 8px rgba(255, 255, 255, 0.1)",
          }}
        >
          {reading.value}
        </span>
        <span
          className="text-sm font-normal ml-1 opacity-40"
          style={{
            color: "#8b8ba0",
            fontFamily: "var(--font-jetbrains), monospace",
          }}
        >
          {reading.unit}
        </span>
      </div>

      {/* Indicator bar with neon glow */}
      <div
        className="w-full h-1.5 rounded-full overflow-hidden mb-1"
        style={{ backgroundColor: "rgba(0, 240, 255, 0.06)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: barWidth,
            background: `linear-gradient(90deg, ${barColor}90, ${barColor})`,
            boxShadow: `0 0 6px ${barColor}60, 0 0 12px ${barColor}30`,
          }}
        />
      </div>
    </div>
  );
}
