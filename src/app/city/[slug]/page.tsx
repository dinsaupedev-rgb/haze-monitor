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
    <div className="min-h-screen px-4 py-8 max-w-3xl mx-auto flex flex-col gap-8">
      {/* Back link placeholder */}
      <div className="h-5 w-20 rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />

      {/* Title skeleton */}
      <div className="h-8 w-48 rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />

      {/* Gauge skeleton */}
      <div className="flex justify-center">
        <div className="w-52 h-52 rounded-2xl bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
      </div>

      {/* Legend skeleton */}
      <div className="h-20 rounded-xl bg-neutral-200 dark:bg-neutral-800 animate-pulse" />

      {/* Cards skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-xl bg-neutral-200 dark:bg-neutral-800 animate-pulse"
          />
        ))}
      </div>

      {/* Chart skeleton */}
      <div className="h-72 rounded-xl bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
    </div>
  );
}

/* ---------- error state ---------- */

function ErrorState() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to map
      </Link>
      <div className="rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950 p-8 text-center max-w-md">
        <p className="text-red-600 dark:text-red-400 font-medium">
          Unable to load air quality data
        </p>
        <p className="text-sm text-red-400 dark:text-red-500 mt-2">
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
    <div className="min-h-screen px-4 py-8 max-w-3xl mx-auto flex flex-col gap-8">
      {/* Back navigation */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors w-fit"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to map
      </Link>

      {/* City heading */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
          {aqiData.city}
        </h1>
        {aqiData.country && (
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            {aqiData.country}
          </p>
        )}
      </div>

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

      {/* 24-hour trend chart */}
      <AqiTrendChart
        data={trendData}
        cities={trendCities}
        height={320}
      />

      {/* Footer: timestamp + source */}
      <footer className="text-xs text-neutral-400 dark:text-neutral-500 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 pb-4">
        <span>Updated {formatAqiTime(aqiData.timestamp)}</span>
        {aqiData.source && (
          <span>
            Source:{" "}
            <a
              href="https://waqi.info"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-neutral-600 dark:hover:text-neutral-300"
            >
              {aqiData.source}
            </a>
          </span>
        )}
        <span>Dominant pollutant: {aqiData.dominantPollutant?.toUpperCase()}</span>
      </footer>
    </div>
  );
}
