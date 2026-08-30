// AQI Category definition
export interface AqiCategory {
  label: string;
  color: string;
  range: [number, number];
  healthImplications: string;
}

// Individual pollutant reading
export interface PollutantReading {
  name: string;
  value: number;
  unit: string;
  fullName: string;
}

// AQI data for a city
export interface AqiData {
  city: string;
  citySlug: string;
  country: string;
  aqi: number;
  dominantPollutant: string;
  measurements: PollutantReading[];
  timestamp: string;
  source: string;
  lat: number;
  lng: number;
}

// Map station marker (from WAQI bounds API)
export interface MapStation {
  id: string;
  stationName: string;
  lat: number;
  lng: number;
  aqi: number;
  dominantPollutant: string;
}

// City search result
export interface CitySearchResult {
  id: string;
  displayName: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

// Seed city from cities.json
export interface SeedCity {
  name: string;
  country: string;
  lat: number;
  lng: number;
  slug: string;
}

// WAQI API response shapes
export interface WaqiFeedResponse {
  status: string;
  data: {
    aqi: number | string;
    idx: number;
    city: {
      geo: [number, number];
      name: string;
      url: string;
    };
    time: {
      iso: string;
      s: string;
      tz: string;
    };
    iaqi: Record<string, { v: number }>;
    dominantpol?: string;
  };
}

export interface WaqiSearchResponse {
  status: string;
  data: Array<{
    uid: number;
    aqi: number | string;
    city: {
      geo: [number, number];
      name: string;
      url: string;
    };
  }>;
}

export interface WaqiBoundsResponse {
  status: string;
  data: Array<{
    uid: number;
    aqi: number | string;
    city: {
      geo: [number, number];
      name: string;
      url: string;
    };
  }>;
}
