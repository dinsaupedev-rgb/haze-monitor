"use client";

import { getAqiCategory, getContrastTextColor } from "@/lib/utils";

interface AqiGaugeProps {
  aqi: number;
  city?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function AqiGauge({ aqi, city, size = "md", className = "" }: AqiGaugeProps) {
  const category = getAqiCategory(aqi);
  const textColor = getContrastTextColor(aqi);

  const sizeClasses = {
    sm: "w-20 h-20 text-xl",
    md: "w-28 h-28 text-3xl",
    lg: "w-36 h-36 text-5xl",
  };

  const labelSizes = {
    sm: "text-[10px]",
    md: "text-xs",
    lg: "text-sm",
  };

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div
        className={`${sizeClasses[size]} rounded-full flex flex-col items-center justify-center font-bold shadow-lg transition-colors`}
        style={{ backgroundColor: category.color, color: textColor }}
      >
        <span>{aqi}</span>
        <span className={`${labelSizes[size]} font-medium opacity-80`}>AQI</span>
      </div>
      <div className="text-center">
        <p
          className={`${labelSizes[size]} font-semibold`}
          style={{ color: category.color }}
        >
          {category.label}
        </p>
        {city && <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{city}</p>}
      </div>
    </div>
  );
}
