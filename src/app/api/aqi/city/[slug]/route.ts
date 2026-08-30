import { type NextRequest } from "next/server";
import type { WaqiFeedResponse, AqiData, PollutantReading } from "@/lib/types";
import { POLLUTANTS } from "@/lib/constants";
import { slugify } from "@/lib/utils";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  if (!slug) {
    return Response.json(
      { error: "City slug is required" },
      { status: 400 }
    );
  }

  // Convert slug back to city name for WAQI API
  // Slug format: "city-country" — strip country suffix to get city name
  const knownCountries = [
    "malaysia","indonesia","thailand","singapore","philippines","vietnam",
    "india","china","japan","korea","usa","uk","germany","france",
    "australia","brazil","canada","russia","mexico","peru","colombia",
  ];
  let cityName = slug.replace(/-/g, " ");
  for (const c of knownCountries) {
    if (cityName.toLowerCase().endsWith(` ${c}`)) {
      cityName = cityName.slice(0, -(c.length + 1)).trim();
      break;
    }
  }
  const token = process.env.WAQI_TOKEN || "demo";

  try {
    const url = `https://api.waqi.info/feed/${encodeURIComponent(cityName)}/?token=${token}`;
    const res = await fetch(url);
    const json: WaqiFeedResponse = await res.json();

    if (json.status !== "ok" || !json.data) {
      return Response.json(
        { error: "City not found or API error", slug },
        { status: 404 }
      );
    }

    const { data } = json;
    const aqiValue =
      typeof data.aqi === "string" ? parseInt(data.aqi, 10) : data.aqi;

    // Map iaqi pollutant readings to PollutantReading[]
    const measurements: PollutantReading[] = [];
    if (data.iaqi) {
      for (const [key, reading] of Object.entries(data.iaqi)) {
        const pollutantKey = key.toLowerCase();
        const pollutantInfo = POLLUTANTS[pollutantKey];
        if (pollutantInfo) {
          measurements.push({
            name: pollutantKey,
            value: reading.v,
            unit: pollutantInfo.unit,
            fullName: pollutantInfo.fullName,
          });
        }
      }
    }

    // Extract city name from WAQI response (e.g., "Kuala Lumpur, Malaysia")
    const fullName = data.city?.name || cityName;
    const cityParts = fullName.split(",").map((s) => s.trim());
    const city = cityParts[0] || cityName;
    const country = cityParts[1] || "";

    const citySlug = slugify(city, country);

    const aqiData: AqiData = {
      city,
      citySlug,
      country,
      aqi: isNaN(aqiValue) ? 0 : aqiValue,
      dominantPollutant: data.dominantpol || "",
      measurements,
      timestamp: data.time?.iso || new Date().toISOString(),
      source: "WAQI",
      lat: data.city?.geo?.[0] ?? 0,
      lng: data.city?.geo?.[1] ?? 0,
    };

    return Response.json(aqiData);
  } catch (error) {
    console.error(`[AQI City] Error fetching data for "${cityName}":`, error);
    return Response.json(
      { error: "Failed to fetch AQI data", slug },
      { status: 500 }
    );
  }
}
