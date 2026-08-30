import { type NextRequest } from "next/server";
import type { WaqiSearchResponse, CitySearchResult } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const keyword = searchParams.get("keyword");

  if (!keyword || keyword.trim().length === 0) {
    return Response.json(
      { results: [], error: "keyword query parameter is required" },
      { status: 400 }
    );
  }

  const token = process.env.WAQI_TOKEN || "demo";

  try {
    const url = `https://api.waqi.info/search/?keyword=${encodeURIComponent(keyword)}&token=${token}`;
    const res = await fetch(url);
    const json: WaqiSearchResponse = await res.json();

    if (json.status !== "ok" || !Array.isArray(json.data)) {
      return Response.json({ results: [] });
    }

    const results: CitySearchResult[] = json.data.map((item) => {
      // WAQI search returns `station`, not `city`
      const station = (item as any).station || (item as any).city || {};
      const fullName = station.name || "Unknown";
      const cityParts = fullName.split(",").map((s: string) => s.trim());
      const city = cityParts[0] || "";
      const country = cityParts[cityParts.length - 1] || "";
      const geo = station.geo || [];

      return {
        id: String(item.uid),
        displayName: fullName,
        city,
        country,
        lat: geo[0] ?? 0,
        lng: geo[1] ?? 0,
      };
    });

    return Response.json({ results });
  } catch (error) {
    console.error(`[AQI Search] Error searching for "${keyword}":`, error);
    return Response.json({ results: [] });
  }
}
