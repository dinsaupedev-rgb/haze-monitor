import { AQI_CATEGORIES } from "./constants";
import { AqiCategory } from "./types";

/**
 * Get the AQI category for a numeric AQI value
 */
export function getAqiCategory(aqi: number): AqiCategory {
  for (const cat of AQI_CATEGORIES) {
    if (aqi >= cat.range[0] && aqi <= cat.range[1]) {
      return cat;
    }
  }
  // Beyond 500, use Hazardous
  return AQI_CATEGORIES[AQI_CATEGORIES.length - 1];
}

/**
 * Format AQI time to a human-readable string
 */
export function formatAqiTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;

    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  } catch {
    return "Unknown";
  }
}

/**
 * Create a URL slug from city name and country
 */
export function slugify(city: string, country: string): string {
  return `${city}-${country}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Parse a city slug back to city and country parts
 */
export function parseAqiSlug(slug: string): { city: string; country: string } {
  // We store as city-country, so split on last hyphen group
  // Simple approach: try known countries
  const countries = [
    "malaysia",
    "indonesia",
    "thailand",
    "singapore",
    "philippines",
    "vietnam",
    "india",
    "china",
    "japan",
    "korea",
    "usa",
    "uk",
    "germany",
    "france",
    "australia",
    "brazil",
    "canada",
  ];

  for (const c of countries) {
    if (slug.endsWith(`-${c}`)) {
      const city = slug.slice(0, -(c.length + 1)).replace(/-/g, " ");
      return { city, country: c };
    }
  }

  // Fallback: split on last hyphen
  const lastHyphen = slug.lastIndexOf("-");
  if (lastHyphen > 0) {
    return {
      city: slug.slice(0, lastHyphen).replace(/-/g, " "),
      country: slug.slice(lastHyphen + 1),
    };
  }

  return { city: slug.replace(/-/g, " "), country: "" };
}

/**
 * Get text color for AQI background (black for light colors, white for dark)
 */
export function getContrastTextColor(aqi: number): string {
  const cat = getAqiCategory(aqi);
  // Yellow (#ffff00) needs black text; darker backgrounds need white
  if (cat.color === "#ffff00" || cat.color === "#00e400") return "#000000";
  return "#ffffff";
}

/**
 * Clamp AQI to valid range
 */
export function clampAqi(aqi: number): number {
  return Math.max(0, Math.min(500, Math.round(aqi)));
}
