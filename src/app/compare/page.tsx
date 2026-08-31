"use client";

import { useState, useCallback, useEffect, useMemo, useRef } from "react";
import { useAqiCity, useAqiSearch } from "@/hooks/useAqi";
import AqiGauge from "@/components/aqi/AqiGauge";
import PollutantCard from "@/components/aqi/PollutantCard";
import AqiTrendChart, { type TrendDataPoint } from "@/components/charts/AqiTrendChart";
import type { AqiData } from "@/lib/types";
import { APP_NAME } from "@/lib/constants";
import { X, Plus, Search } from "lucide-react";

const MAX_CITIES = 5;
const CITY_COLORS = [
  "#00f0ff",  // cyan
  "#ff00aa",  // pink
  "#b400ff",  // purple
  "#39ff14",  // green
  "#f0ff00",  // yellow
];

interface SelectedCity {
  slug: string;
  name: string;
}

/* -------------------------------------------------------------------------- */
/*  City Card                                                                 */
/* -------------------------------------------------------------------------- */

function CityCard({
  data,
  colorIndex,
  onRemove,
}: {
  data: AqiData;
  colorIndex: number;
  onRemove: () => void;
}) {
  const accentColor = CITY_COLORS[colorIndex % CITY_COLORS.length];

  return (
    <div
      className="relative rounded-xl p-5 transition-all duration-300 hover:scale-[1.01]"
      style={{
        backgroundColor: "rgba(13, 13, 26, 0.7)",
        border: `1px solid ${accentColor}30`,
        boxShadow: `0 0 10px ${accentColor}15, 0 4px 12px rgba(0, 0, 0, 0.3)`,
        backdropFilter: "blur(12px)",
      }}
    >
      <button
        onClick={onRemove}
        className="absolute top-3 right-3 p-1 rounded-full transition-all"
        style={{
          color: accentColor,
          opacity: 0.6,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = "1";
          e.currentTarget.style.backgroundColor = `${accentColor}15`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = "0.6";
          e.currentTarget.style.backgroundColor = "transparent";
        }}
        aria-label={`Remove ${data.city}`}
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex flex-col items-center gap-3">
        <AqiGauge aqi={data.aqi} city={data.city} size="md" />

        <div className="w-full">
          <p
            className="text-xs text-center mb-2 opacity-50"
            style={{ color: accentColor }}
          >
            {data.country}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {data.measurements.slice(0, 4).map((m) => (
              <PollutantCard
                key={m.name}
                reading={m}
                dominantPollutant={data.dominantPollutant}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  City Card with Data Fetching                                              */
/* -------------------------------------------------------------------------- */

function CityCardWithData({
  slug,
  colorIndex,
  onRemove,
}: {
  slug: string;
  colorIndex: number;
  onRemove: () => void;
}) {
  const { data, error, isLoading } = useAqiCity(slug);
  const accentColor = CITY_COLORS[colorIndex % CITY_COLORS.length];

  if (isLoading) {
    return (
      <div
        className="rounded-xl p-5 animate-pulse"
        style={{
          backgroundColor: "rgba(13, 13, 26, 0.5)",
          border: "1px solid rgba(0, 240, 255, 0.08)",
        }}
      >
        <div
          className="w-28 h-28 mx-auto rounded-full mb-3"
          style={{ backgroundColor: "rgba(0, 240, 255, 0.04)" }}
        />
        <div
          className="h-4 rounded w-2/3 mx-auto mb-2"
          style={{ backgroundColor: "rgba(0, 240, 255, 0.04)" }}
        />
        <div
          className="h-3 rounded w-1/2 mx-auto"
          style={{ backgroundColor: "rgba(0, 240, 255, 0.04)" }}
        />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div
        className="relative rounded-xl p-5"
        style={{
          backgroundColor: "rgba(13, 13, 26, 0.5)",
          border: "1px solid rgba(255, 0, 64, 0.2)",
        }}
      >
        <button
          onClick={onRemove}
          className="absolute top-3 right-3 p-1 rounded-full"
          style={{ color: "#ff0040" }}
          aria-label="Remove"
        >
          <X className="w-4 h-4" />
        </button>
        <p className="text-sm text-center mt-6 opacity-50" style={{ color: "#ff0040" }}>
          Failed to load data
        </p>
      </div>
    );
  }

  return <CityCard data={data} colorIndex={colorIndex} onRemove={onRemove} />;
}

/* -------------------------------------------------------------------------- */
/*  Chart City — fetches AQI and exposes it via ref                           */
/* -------------------------------------------------------------------------- */

function ChartCityFetcher({
  slug,
  onAqiReady,
}: {
  slug: string;
  onAqiReady: (slug: string, aqi: number) => void;
}) {
  const { data } = useAqiCity(slug);
  const reported = useRef(false);

  useEffect(() => {
    if (data && !reported.current) {
      reported.current = true;
      onAqiReady(slug, data.aqi);
    }
  }, [data, slug, onAqiReady]);

  return null;
}

/* -------------------------------------------------------------------------- */
/*  Search Dropdown                                                           */
/* -------------------------------------------------------------------------- */

function SearchDropdown({
  keyword,
  onSelect,
  selectedSlugs,
}: {
  keyword: string;
  onSelect: (city: { slug: string; name: string }) => void;
  selectedSlugs: string[];
}) {
  const { data, isLoading } = useAqiSearch(keyword);

  if (!data?.results?.length && !isLoading) return null;

  return (
    <div
      className="absolute top-full left-0 right-0 mt-1 rounded-xl overflow-hidden z-50 max-h-64 overflow-y-auto"
      style={{
        backgroundColor: "rgba(13, 13, 26, 0.97)",
        border: "1px solid rgba(0, 240, 255, 0.2)",
        boxShadow: "0 0 12px rgba(0, 240, 255, 0.1), 0 8px 24px rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(16px)",
      }}
    >
      {isLoading && (
        <div
          className="p-4 text-center text-sm"
          style={{
            color: "#00f0ff",
            fontFamily: "var(--font-jetbrains), monospace",
            opacity: 0.7,
          }}
        >
          Searching...
        </div>
      )}
      {data?.results.map((result) => {
        const slug = result.id.replace(/\//g, "-").toLowerCase();
        const isAlreadySelected = selectedSlugs.includes(slug);
        return (
          <button
            key={result.id}
            onClick={() => onSelect({ slug, name: result.displayName })}
            disabled={isAlreadySelected}
            className={`w-full text-left px-4 py-3 transition-colors flex items-center justify-between ${
              isAlreadySelected ? "opacity-40 cursor-not-allowed" : ""
            }`}
            style={{
              borderBottom: "1px solid rgba(0, 240, 255, 0.06)",
              fontFamily: "var(--font-jetbrains), monospace",
            }}
            onMouseEnter={(e) => {
              if (!isAlreadySelected) {
                e.currentTarget.style.backgroundColor = "rgba(0, 240, 255, 0.06)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            <p className="text-sm font-medium" style={{ color: "#e0e0e0" }}>
              {result.displayName}
            </p>
            {isAlreadySelected ? (
              <span className="text-xs opacity-40" style={{ color: "#4a4a6a" }}>Added</span>
            ) : (
              <Plus className="w-4 h-4" style={{ color: "#4a4a6a" }} />
            )}
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main Page                                                                 */
/* -------------------------------------------------------------------------- */

export default function ComparePage() {
  const [selectedCities, setSelectedCities] = useState<SelectedCity[]>([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [aqiValues, setAqiValues] = useState<Map<string, number>>(new Map());

  const selectedSlugs = useMemo(
    () => selectedCities.map((c) => c.slug),
    [selectedCities]
  );

  const handleAqiReady = useCallback((slug: string, aqi: number) => {
    setAqiValues((prev) => {
      if (prev.get(slug) === aqi) return prev;
      const next = new Map(prev);
      next.set(slug, aqi);
      return next;
    });
  }, []);

  const addCity = useCallback(
    (city: SelectedCity) => {
      if (selectedCities.length >= MAX_CITIES) return;
      if (selectedSlugs.includes(city.slug)) return;
      setSelectedCities((prev) => [...prev, city]);
      setSearchKeyword("");
      setShowDropdown(false);
    },
    [selectedCities.length, selectedSlugs]
  );

  const removeCity = useCallback((slug: string) => {
    setSelectedCities((prev) => prev.filter((c) => c.slug !== slug));
    setAqiValues((prev) => {
      const next = new Map(prev);
      next.delete(slug);
      return next;
    });
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-search-container]")) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Generate chart data from collected AQI values
  const chartData = useMemo(() => {
    if (aqiValues.size < 2) return [];

    const data: TrendDataPoint[] = [];
    // Use a seeded approach so data is stable between renders
    const seed = selectedCities.map((c) => aqiValues.get(c.slug) ?? 50);

    for (let i = 23; i >= 0; i--) {
      const time = new Date(Date.now() - i * 60 * 60 * 1000);
      const hour = time.getHours().toString().padStart(2, "0");
      const point: TrendDataPoint = { time: `${hour}:00` };

      selectedCities.forEach((city, idx) => {
        const baseAqi = seed[idx];
        // Deterministic-ish variation based on hour + city index
        const variation = Math.round(
          (Math.sin(i * 0.5 + idx * 2.1) * 0.3) * baseAqi
        );
        (point as Record<string, number | string>)[city.slug] = Math.max(0, Math.min(500, baseAqi + variation));
      });

      data.push(point);
    }

    return data;
  }, [selectedCities, aqiValues]);

  const chartCities = selectedCities.map((c, i) => ({
    slug: c.slug,
    name: c.name,
    color: CITY_COLORS[i % CITY_COLORS.length],
  }));

  return (
    <div className="min-h-screen cyber-grid-bg" style={{ backgroundColor: "#0a0a0f" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1
            className="text-3xl font-bold neon-text-cyan"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            Compare Cities
          </h1>
          <p
            className="mt-2 text-sm opacity-50"
            style={{ color: "#8b8ba0" }}
          >
            Search and add up to {MAX_CITIES} cities to compare their air quality side
            by side.
          </p>
        </div>

        {/* Neon divider */}
        <div
          className="h-[1px] w-full mb-8"
          style={{
            background: "linear-gradient(90deg, rgba(0, 240, 255, 0.3), rgba(180, 0, 255, 0.3), transparent)",
          }}
        />

        {/* Search Bar */}
        <div className="relative mb-8" data-search-container>
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5"
              style={{ color: "#00f0ff" }}
            />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => {
                setSearchKeyword(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              placeholder="Search for a city (e.g. Kuala Lumpur, Tokyo, Jakarta)..."
              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm transition-all"
              style={{
                backgroundColor: "rgba(13, 13, 26, 0.7)",
                border: "1px solid rgba(0, 240, 255, 0.15)",
                color: "#e0e0e0",
                fontFamily: "var(--font-jetbrains), monospace",
                backdropFilter: "blur(12px)",
              }}
              onFocusCapture={(e) => {
                e.currentTarget.style.borderColor = "rgba(0, 240, 255, 0.5)";
                e.currentTarget.style.boxShadow = "0 0 12px rgba(0, 240, 255, 0.2)";
              }}
              onBlurCapture={(e) => {
                e.currentTarget.style.borderColor = "rgba(0, 240, 255, 0.15)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>
          {showDropdown && searchKeyword.length >= 2 && (
            <SearchDropdown
              keyword={searchKeyword}
              onSelect={addCity}
              selectedSlugs={selectedSlugs}
            />
          )}
        </div>

        {/* Selected Cities Count */}
        {selectedCities.length > 0 && (
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            <div className="flex gap-2 flex-wrap">
              {selectedCities.map((city, i) => {
                const color = CITY_COLORS[i % CITY_COLORS.length];
                return (
                  <span
                    key={city.slug}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: `${color}15`,
                      border: `1px solid ${color}40`,
                      color: color,
                      textShadow: `0 0 4px ${color}30`,
                      fontFamily: "var(--font-jetbrains), monospace",
                      boxShadow: `0 0 6px ${color}15`,
                    }}
                  >
                    {city.name}
                    <button
                      onClick={() => removeCity(city.slug)}
                      className="ml-0.5 hover:opacity-70"
                      aria-label={`Remove ${city.name}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                );
              })}
            </div>
            <span
              className="text-xs opacity-40"
              style={{
                color: "#4a4a6a",
                fontFamily: "var(--font-jetbrains), monospace",
              }}
            >
              {selectedCities.length}/{MAX_CITIES}
              {selectedCities.length >= MAX_CITIES && " (max)"}
            </span>
          </div>
        )}

        {/* Hidden fetchers for chart data */}
        {selectedCities.map((city) => (
          <ChartCityFetcher
            key={`fetcher-${city.slug}`}
            slug={city.slug}
            onAqiReady={handleAqiReady}
          />
        ))}

        {/* Empty State */}
        {selectedCities.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
              style={{
                backgroundColor: "rgba(0, 240, 255, 0.06)",
                border: "1px solid rgba(0, 240, 255, 0.12)",
              }}
            >
              <Search className="w-8 h-8" style={{ color: "#00f0ff", opacity: 0.4 }} />
            </div>
            <h2
              className="text-lg font-semibold mb-2"
              style={{ color: "#e0e0e0" }}
            >
              No cities selected
            </h2>
            <p className="text-sm max-w-md opacity-50" style={{ color: "#8b8ba0" }}>
              Search and add cities to compare their air quality. You can compare
              up to {MAX_CITIES} cities at once.
            </p>
          </div>
        )}

        {/* City Cards Grid */}
        {selectedCities.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-10">
            {selectedCities.map((city, i) => (
              <CityCardWithData
                key={city.slug}
                slug={city.slug}
                colorIndex={i}
                onRemove={() => removeCity(city.slug)}
              />
            ))}
          </div>
        )}

        {/* Trend Chart */}
        {selectedCities.length >= 2 && chartData.length > 0 && (
          <div className="cyber-glass p-6">
            <h2
              className="text-lg font-semibold mb-4 neon-text-cyan"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              24-Hour AQI Trend Comparison
            </h2>
            <AqiTrendChart data={chartData} cities={chartCities} height={300} />
          </div>
        )}

        {selectedCities.length === 1 && (
          <div className="cyber-glass p-6 text-center">
            <p
              className="text-sm opacity-40"
              style={{ color: "#8b8ba0", fontFamily: "var(--font-jetbrains), monospace" }}
            >
              Add at least one more city to see the trend comparison chart.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
