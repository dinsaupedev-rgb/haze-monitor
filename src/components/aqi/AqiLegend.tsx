import { AQI_CATEGORIES } from "@/lib/constants";

/**
 * Compact horizontal legend showing the EPA AQI colour scale.
 * Pure presentational — no interactivity needed.
 */
export default function AqiLegend() {
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
        AQI Scale
      </h3>

      {/* Colour bar */}
      <div className="flex w-full h-4 rounded-md overflow-hidden mb-2">
        {AQI_CATEGORIES.map((cat) => (
          <div
            key={cat.label}
            className="flex-1"
            style={{ backgroundColor: cat.color }}
            title={`${cat.label} (${cat.range[0]}–${cat.range[1]})`}
          />
        ))}
      </div>

      {/* Labels beneath */}
      <div className="flex w-full">
        {AQI_CATEGORIES.map((cat) => (
          <div key={cat.label} className="flex-1 text-center">
            <span className="block text-[10px] leading-tight text-neutral-500 dark:text-neutral-400">
              {cat.range[0]}–{cat.range[1]}
            </span>
            <span className="block text-[10px] leading-tight font-medium text-neutral-700 dark:text-neutral-300 mt-0.5">
              {cat.label.split(" ").slice(0, 2).join(" ")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
