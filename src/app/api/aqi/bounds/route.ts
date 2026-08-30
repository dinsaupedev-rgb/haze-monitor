import { type NextRequest } from "next/server";
import type { MapStation } from "@/lib/types";

export const revalidate = 300; // 5 minutes

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const lat1 = searchParams.get("lat1");
  const lng1 = searchParams.get("lng1");
  const lat2 = searchParams.get("lat2");
  const lng2 = searchParams.get("lng2");

  if (!lat1 || !lng1 || !lat2 || !lng2) {
    return Response.json(
      { stations: [], error: "Missing required query params: lat1, lng1, lat2, lng2" },
      { status: 400 }
    );
  }

  const token = process.env.WAQI_TOKEN || "demo";

  try {
    const url = `https://api.waqi.info/map/bounds/?latlng=${lat1},${lng1},${lat2},${lng2}&networks=all&token=${token}`;
    const res = await fetch(url, { next: { revalidate: 300 } });
    const json = await res.json();

    if (json.status !== "ok" || !Array.isArray(json.data)) {
      return Response.json({ stations: [] });
    }

    // WAQI bounds API returns: { lat, lon, uid, aqi, station: { name, time } }
    const stations: MapStation[] = json.data.map((item: any) => {
      const aqiValue =
        typeof item.aqi === "string" ? parseInt(item.aqi, 10) : item.aqi;

      return {
        id: String(item.uid),
        stationName: item.station?.name || "Unknown Station",
        lat: item.lat ?? 0,
        lng: item.lon ?? 0,
        aqi: isNaN(aqiValue) ? 0 : aqiValue,
        dominantPollutant: "", // Bounds API doesn't provide this
      };
    });

    return Response.json({ stations });
  } catch (error) {
    console.error("[AQI Bounds] Error fetching stations:", error);
    return Response.json({ stations: [] });
  }
}
