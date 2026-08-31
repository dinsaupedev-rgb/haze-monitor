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

  const sizeConfig = {
    sm: {
      gauge: "w-20 h-20",
      text: "text-xl",
      label: "text-[10px]",
      ring: "w-24 h-24",
    },
    md: {
      gauge: "w-28 h-28",
      text: "text-3xl",
      label: "text-xs",
      ring: "w-34 h-34",
    },
    lg: {
      gauge: "w-36 h-36",
      text: "text-5xl",
      label: "text-sm",
      ring: "w-42 h-42",
    },
  };

  const cfg = sizeConfig[size];

  // Neon glow colors for different AQI levels
  const glowColor = category.color;
  const glowShadow = `0 0 8px ${category.color}40, 0 0 16px ${category.color}25, 0 0 32px ${category.color}15`;
  const outerGlow = `0 0 12px ${category.color}30, 0 0 24px ${category.color}15, 0 0 48px ${category.color}08`;

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      {/* Outer rotating ring */}
      <div className="relative">
        <div
          className={`absolute inset-0 ${cfg.ring} rounded-full animate-rotate-scan`}
          style={{
            background: `conic-gradient(from 0deg, transparent, ${category.color}60, transparent, ${category.color}30, transparent)`,
            filter: "blur(1px)",
          }}
        />

        {/* Middle pulsing ring */}
        <div
          className="absolute inset-1 rounded-full animate-neon-pulse"
          style={{
            border: `2px solid ${category.color}`,
            boxShadow: glowShadow,
          }}
        />

        {/* Main AQI circle */}
        <div
          className={`${cfg.gauge} rounded-full flex flex-col items-center justify-center font-bold relative z-10 transition-all duration-500`}
          style={{
            backgroundColor: "#0a0a0f",
            border: `2px solid ${category.color}`,
            boxShadow: `${outerGlow}, inset 0 0 20px ${category.color}10`,
            color: category.color,
          }}
        >
          <span
            className={cfg.text}
            style={{
              textShadow: `0 0 10px ${category.color}, 0 0 20px ${category.color}80`,
              fontFamily: "var(--font-jetbrains), monospace",
            }}
          >
            {aqi}
          </span>
          <span
            className={`${cfg.label} font-medium uppercase tracking-widest opacity-70`}
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            AQI
          </span>
        </div>
      </div>

      {/* Category label + city */}
      <div className="text-center">
        <p
          className={`${cfg.label} font-semibold uppercase tracking-wider`}
          style={{
            color: category.color,
            textShadow: `0 0 8px ${category.color}60`,
          }}
        >
          {category.label}
        </p>
        {city && (
          <p
            className="text-xs mt-0.5 opacity-60"
            style={{
              color: "#8b8ba0",
              fontFamily: "var(--font-jetbrains), monospace",
            }}
          >
            {city}
          </p>
        )}
      </div>
    </div>
  );
}
