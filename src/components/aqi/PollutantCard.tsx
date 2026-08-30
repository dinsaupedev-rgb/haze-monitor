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

  const colors = ["#00e400", "#ffff00", "#ff7e00", "#ff0000", "#8f3f97"];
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
      className={`rounded-xl border p-4 transition-colors ${
        isDominant
          ? "border-blue-500/50 bg-blue-500/10 dark:bg-blue-500/5"
          : "border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900"
      } ${className}`}
    >
      {/* Header: abbreviation + full name */}
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-sm font-bold uppercase tracking-wide text-neutral-900 dark:text-white">
          {reading.name}
        </span>
        <span className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
          {reading.fullName}
        </span>
      </div>

      {/* Value + unit */}
      <div className="text-2xl font-semibold text-neutral-900 dark:text-white mb-2">
        {reading.value}
        <span className="text-sm font-normal ml-1 text-neutral-500 dark:text-neutral-400">
          {reading.unit}
        </span>
      </div>

      {/* Indicator bar */}
      <div className="w-full h-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden mb-1">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: barWidth, backgroundColor: barColor }}
        />
      </div>

      {/* Dominant label */}
      {isDominant && (
        <p className="text-[10px] font-medium text-blue-500 dark:text-blue-400 mt-1">
          Dominant Pollutant
        </p>
      )}
    </div>
  );
}
