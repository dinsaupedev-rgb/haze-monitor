import { AqiCategory } from "./types";

// EPA AQI Scale — https://www.airnow.gov/aqi/aqi-basics/
export const AQI_CATEGORIES: AqiCategory[] = [
  {
    label: "Good",
    color: "#00e400",
    range: [0, 50],
    healthImplications:
      "Air quality is satisfactory, and air pollution poses little or no risk.",
  },
  {
    label: "Moderate",
    color: "#ffff00",
    range: [51, 100],
    healthImplications:
      "Air quality is acceptable. Some pollutants may be a concern for sensitive individuals.",
  },
  {
    label: "Unhealthy for Sensitive Groups",
    color: "#ff7e00",
    range: [101, 150],
    healthImplications:
      "Sensitive groups may experience health effects. General public is less likely to be affected.",
  },
  {
    label: "Unhealthy",
    color: "#ff0000",
    range: [151, 200],
    healthImplications:
      "Everyone may begin to experience health effects; sensitive groups may experience more serious effects.",
  },
  {
    label: "Very Unhealthy",
    color: "#8f3f97",
    range: [201, 300],
    healthImplications:
      "Health alert: everyone may experience more serious health effects.",
  },
  {
    label: "Hazardous",
    color: "#7e0023",
    range: [301, 500],
    healthImplications:
      "Health warning of emergency conditions. The entire population is likely to be affected.",
  },
];

// Pollutant definitions
export const POLLUTANTS: Record<
  string,
  { fullName: string; unit: string; description: string }
> = {
  pm25: {
    fullName: "Fine Particulate Matter",
    unit: "µg/m³",
    description:
      "Fine particles ≤2.5 micrometers that penetrate deep into the lungs and bloodstream.",
  },
  pm10: {
    fullName: "Coarse Particulate Matter",
    unit: "µg/m³",
    description:
      "Particles ≤10 micrometers that can irritate eyes, nose, and throat.",
  },
  o3: {
    fullName: "Ground-Level Ozone",
    unit: "ppb",
    description:
      "Created by chemical reactions between NOx and VOCs in sunlight. Causes respiratory issues.",
  },
  no2: {
    fullName: "Nitrogen Dioxide",
    unit: "ppb",
    description:
      "A reactive gas from burning fuels. Contributes to smog and acid rain.",
  },
  so2: {
    fullName: "Sulfur Dioxide",
    unit: "ppb",
    description:
      "Produced by burning fossil fuels. Contributes to particle pollution and acid rain.",
  },
  co: {
    fullName: "Carbon Monoxide",
    unit: "ppm",
    description:
      "Odorless, colorless gas from incomplete combustion. Reduces oxygen delivery to organs.",
  },
};

// Default map center (Kuala Lumpur, Malaysia)
export const DEFAULT_MAP_CENTER: [number, number] = [3.139, 101.6869];
export const DEFAULT_MAP_ZOOM = 6;

// App name
export const APP_NAME = "HazeWatch";
