import { type NextRequest } from "next/server";

export const revalidate = 600; // 10 minutes

interface OwmPollutant {
  name: string;
  value: number;
}

interface OwmMain {
  aqi: number;
  components: Record<string, number>;
}

interface OwmPollutionResponse {
  coord: { lon: number; lat: number };
  list: Array<{
    main: OwmMain;
    components: Record<string, number>;
    dt: number;
  }>;
}

interface NormalizedPollutant {
  name: string;
  fullName: string;
  value: number;
  unit: string;
}

interface NormalizedPollution {
  lat: number;
  lon: number;
  aqi: number;
  aqiLabel: string;
  pollutants: NormalizedPollutant[];
  timestamp: string;
}

const AQI_LABELS: Record<number, string> = {
  1: "Good",
  2: "Fair",
  3: "Moderate",
  4: "Poor",
  5: "Very Poor",
};

const OWM_POLLUTANT_MAP: Record<string, { fullName: string; unit: string }> = {
  co: { fullName: "Carbon Monoxide", unit: "µg/m³" },
  no: { fullName: "Nitric Oxide", unit: "µg/m³" },
  no2: { fullName: "Nitrogen Dioxide", unit: "µg/m³" },
  o3: { fullName: "Ozone", unit: "µg/m³" },
  so2: { fullName: "Sulfur Dioxide", unit: "µg/m³" },
  pm2_5: { fullName: "Fine Particulate Matter", unit: "µg/m³" },
  pm10: { fullName: "Coarse Particulate Matter", unit: "µg/m³" },
  nh3: { fullName: "Ammonia", unit: "µg/m³" },
};

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");

  if (!lat || !lon) {
    return Response.json(
      { error: "lat and lon query parameters are required" },
      { status: 400 }
    );
  }

  const apiKey = process.env.OWM_API_KEY || "demo";

  try {
    const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;
    const res = await fetch(url);

    if (!res.ok) {
      const errorBody = await res.text();
      console.error("[Pollution] OWM API error:", res.status, errorBody);
      return Response.json(
        { error: "OpenWeatherMap API error", status: res.status },
        { status: res.status }
      );
    }

    const json: OwmPollutionResponse = await res.json();

    if (!json.list || json.list.length === 0) {
      return Response.json(
        { error: "No pollution data available for this location" },
        { status: 404 }
      );
    }

    const entry = json.list[0];
    const pollutants: NormalizedPollutant[] = [];

    for (const [key, value] of Object.entries(entry.components)) {
      const info = OWM_POLLUTANT_MAP[key];
      if (info) {
        pollutants.push({
          name: key,
          fullName: info.fullName,
          value,
          unit: info.unit,
        });
      }
    }

    const normalized: NormalizedPollution = {
      lat: json.coord?.lat ?? parseFloat(lat),
      lon: json.coord?.lon ?? parseFloat(lon),
      aqi: entry.main.aqi,
      aqiLabel: AQI_LABELS[entry.main.aqi] || "Unknown",
      pollutants,
      timestamp: new Date(entry.dt * 1000).toISOString(),
    };

    return Response.json(normalized);
  } catch (error) {
    console.error("[Pollution] Error fetching OWM data:", error);
    return Response.json(
      { error: "Failed to fetch pollution data" },
      { status: 500 }
    );
  }
}
