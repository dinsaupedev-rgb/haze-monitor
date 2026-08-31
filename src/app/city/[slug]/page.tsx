"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useAqiCity } from "@/hooks/useAqi";
import AqiGauge from "@/components/aqi/AqiGauge";
import PollutantCard from "@/components/aqi/PollutantCard";
import AqiLegend from "@/components/aqi/AqiLegend";
import AqiTrendChart, { generateMockTrend } from "@/components/charts/AqiTrendChart";
import { formatAqiTime, getAqiCategory } from "@/lib/utils";
import type { AqiData } from "@/lib/types";

/* ---------- skeleton ---------- */

function LoadingSkeleton() {
  return (
    <div className="min-h-screen px-4 py-8 max-w-3xl mx-auto flex flex-col gap-8 cyber-grid-bg">
      {/* Back link placeholder */}
      <div className="h-5 w-20 rounded" style={{ backgroundColor: "rgba(0, 240, 255, 0.06)" }} />

      {/* Title skeleton */}
      <div className="h-8 w-48 rounded" style={{ backgroundColor: "rgba(0, 240, 255, 0.06)" }} />

      {/* Gauge skeleton */}
      <div className="flex justify-center">
        <div
          className="w-52 h-52 rounded-full"
          style={{ backgroundColor: "rgba(0, 240, 255, 0.04)", border: "1px solid rgba(0, 240, 255, 0.08)" }}
        />
      </div>

      {/* Legend skeleton */}
      <div className="h-20 rounded-xl" style={{ backgroundColor: "rgba(0, 240, 255, 0.04)" }} />

      {/* Cards skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-xl"
            style={{ backgroundColor: "rgba(0, 240, 255, 0.04)" }}
          />
        ))}
      </div>

      {/* Chart skeleton */}
      <div className="h-72 rounded-xl" style={{ backgroundColor: "rgba(0, 240, 255, 0.04)" }} />
    </div>
  );
}

/* ---------- error state ---------- */

function ErrorState() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 cyber-grid-bg">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm transition-colors neon-text-cyan"
        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
      >
        <ArrowLeft className="w-4 h-4" />
        Back to map
      </Link>
      <div
        className="rounded-xl p-8 text-center max-w-md"
        style={{
          backgroundColor: "rgba(255, 0, 64, 0.05)",
          border: "1px solid rgba(255, 0, 64, 0.3)",
          boxShadow: "0 0 12px rgba(255, 0, 64, 0.1)",
        }}
      >
        <p className="font-medium" style={{ color: "#ff0040", textShadow: "0 0 6px rgba(255, 0, 64, 0.4)" }}>
          Unable to load air quality data
        </p>
        <p className="text-sm mt-2 opacity-60" style={{ color: "#ff0040" }}>
          Please try again later or pick a different city.
        </p>
      </div>
    </div>
  );
}

/* ---------- page ---------- */

export default function CityPage(props: { params: Promise<{ slug: string }> }) {
  const params = use(props.params);
  const slug = params.slug;

  const { data, error, isLoading } = useAqiCity(slug);

  // Loading
  if (isLoading) return <LoadingSkeleton />;

  // Error or no data
  if (error || !data) return <ErrorState />;

  const aqiData = data as AqiData;

  // Generate mock 24h trend data from current AQI
  const trendData = generateMockTrend(aqiData.aqi);

  // Prepare trend chart cities config (single city line)
  const cat = getAqiCategory(aqiData.aqi);
  const trendCities = [
    {
      slug: aqiData.citySlug || slug,
      name: aqiData.city,
      color: cat.color,
    },
  ];

  return (
    <div className="min-h-screen px-4 py-8 max-w-3xl mx-auto flex flex-col gap-8 cyber-grid-bg">
      {/* Back navigation */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm transition-colors w-fit neon-text-cyan"
        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
      >
        <ArrowLeft className="w-4 h-4" />
        Back to map
      </Link>

      {/* City heading with neon glow */}
      <div>
        <h1
          className="text-3xl font-bold neon-text-cyan"
          style={{
            fontFamily: "var(--font-jetbrains), monospace",
          }}
        >
          {aqiData.city}
        </h1>
        {aqiData.country && (
          <p
            className="text-sm mt-1 opacity-50"
            style={{ color: "#8b8ba0" }}
          >
            {aqiData.country}
          </p>
        )}
      </div>

      {/* Neon divider */}
      <div
        className="h-[1px] w-full"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.3), rgba(180, 0, 255, 0.3), transparent)",
        }}
      />

      {/* AQI gauge — centred */}
      <div className="flex justify-center">
        <div className="w-full max-w-sm">
          <AqiGauge aqi={aqiData.aqi} />
        </div>
      </div>

      {/* AQI legend */}
      <AqiLegend />

      {/* Pollutant grid */}
      {aqiData.measurements && aqiData.measurements.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {aqiData.measurements.map((m) => (
            <PollutantCard
              key={m.name}
              reading={m}
              dominantPollutant={aqiData.dominantPollutant}
            />
          ))}
        </div>
      )}

      {/* Neon divider */}
      <div
        className="h-[1px] w-full"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.2), rgba(255, 0, 170, 0.2), transparent)",
        }}
      />

      {/* 24-hour trend chart */}
      <AqiTrendChart
        data={trendData}
        cities={trendCities}
        height={320}
      />

      {/* Footer: timestamp + source */}
      <footer
        className="text-xs flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 pb-4 opacity-40"
        style={{ color: "#4a4a6a", fontFamily: "var(--font-jetbrains), monospace" }}
      >
        <span>Updated {formatAqiTime(aqiData.timestamp)}</span>
        {aqiData.source && (
          <span>
            Source:{' '}
            <a
              href="https://waqi.info"
              target="_blank"
              rel="noopener noreferrer"
              className="neon-text-cyan"
              style={{ opacity: 0.8 }}
            >
              {aqiData.source}
            </a>
          </span>
        )}
        <span>Dominant: {aqiData.dominantPollutant?.toUpperCase()}</span>
      </footer>
    </div>
  );
}
