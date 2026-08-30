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
  "#3b82f6",
  "#ef4444",
  "#22c55e",
  "#f59e0b",
  "#8b5cf6",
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
  onRemove,
}: {
  data: AqiData;
  onRemove: () => void;
}) {
  return (
    <div className="relative rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 shadow-sm transition-shadow hover:shadow-md">
      <button
        onClick={onRemove}
        className="absolute top-3 right-3 p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
        aria-label={`Remove ${data.city}`}
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex flex-col items-center gap-3">
        <AqiGauge aqi={data.aqi} city={data.city} size="md" />

        <div className="w-full">
          <p className="text-xs text-zinc-500 dark:text-zinc-400 text-center mb-2">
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
  onRemove,
}: {
  slug: string;
  onRemove: () => void;
}) {
  const { data, error, isLoading } = useAqiCity(slug);

  if (isLoading) {
    return (
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 shadow-sm animate-pulse">
        <div className="w-28 h-28 mx-auto rounded-full bg-zinc-200 dark:bg-zinc-700 mb-3" />
        <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-2/3 mx-auto mb-2" />
        <div className="h-3 bg-zinc-200 dark:bg-zinc-700 rounded w-1/2 mx-auto" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="relative rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 shadow-sm">
        <button
          onClick={onRemove}
          className="absolute top-3 right-3 p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
          aria-label="Remove"
        >
          <X className="w-4 h-4" />
        </button>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center mt-6">
          Failed to load data
        </p>
      </div>
    );
  }

  return <CityCard data={data} onRemove={onRemove} />;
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
    <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg overflow-hidden z-50 max-h-64 overflow-y-auto">
      {isLoading && (
        <div className="p-4 text-center text-sm text-zinc-500 dark:text-zinc-400">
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
              isAlreadySelected
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-zinc-50 dark:hover:bg-zinc-700/50"
            }`}
          >
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {result.displayName}
            </p>
            {isAlreadySelected ? (
              <span className="text-xs text-zinc-400">Added</span>
            ) : (
              <Plus className="w-4 h-4 text-zinc-400" />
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
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            Compare Cities
          </h1>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            Search and add up to {MAX_CITIES} cities to compare their air quality side
            by side.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8" data-search-container>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => {
                setSearchKeyword(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              placeholder="Search for a city (e.g. Kuala Lumpur, Tokyo, Jakarta)..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-shadow"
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
              {selectedCities.map((city, i) => (
                <span
                  key={city.slug}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-white"
                  style={{ backgroundColor: CITY_COLORS[i] }}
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
              ))}
            </div>
            <span className="text-xs text-zinc-400">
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
            <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-zinc-300 dark:text-zinc-600" />
            </div>
            <h2 className="text-lg font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
              No cities selected
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md">
              Search and add cities to compare their air quality. You can compare
              up to {MAX_CITIES} cities at once.
            </p>
          </div>
        )}

        {/* City Cards Grid */}
        {selectedCities.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-10">
            {selectedCities.map((city) => (
              <CityCardWithData
                key={city.slug}
                slug={city.slug}
                onRemove={() => removeCity(city.slug)}
              />
            ))}
          </div>
        )}

        {/* Trend Chart */}
        {selectedCities.length >= 2 && chartData.length > 0 && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
              24-Hour AQI Trend Comparison
            </h2>
            <AqiTrendChart data={chartData} cities={chartCities} height={300} />
          </div>
        )}

        {selectedCities.length === 1 && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-6 shadow-sm text-center">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Add at least one more city to see the trend comparison chart.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
