"use client";

import useSWR from "swr";
import type { MapStation, AqiData } from "@/lib/types";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

/**
 * Fetch AQI stations within a map bounding box
 */
export function useAqiBounds(
  bounds: { lat1: number; lng1: number; lat2: number; lng2: number } | null
) {
  const key = bounds
    ? `/api/aqi/bounds?lat1=${bounds.lat1}&lng1=${bounds.lng1}&lat2=${bounds.lat2}&lng2=${bounds.lng2}`
    : null;

  return useSWR<{ stations: MapStation[] }>(key, fetcher, {
    refreshInterval: 300_000, // 5 min
    revalidateOnFocus: false,
  });
}

/**
 * Fetch AQI data for a single city
 */
export function useAqiCity(slug: string | null) {
  const key = slug ? `/api/aqi/city/${slug}` : null;
  return useSWR<AqiData>(key, fetcher, {
    refreshInterval: 300_000,
  });
}

/**
 * Search cities by keyword
 */
export function useAqiSearch(keyword: string) {
  const key =
    keyword.length >= 2
      ? `/api/aqi/search?keyword=${encodeURIComponent(keyword)}`
      : null;
  return useSWR<{ results: Array<{ id: string; displayName: string; lat: number; lng: number }> }>(
    key,
    fetcher,
    { revalidateOnFocus: false }
  );
}
