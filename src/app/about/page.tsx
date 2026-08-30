import type { Metadata } from "next";
import { AQI_CATEGORIES, POLLUTANTS, APP_NAME } from "@/lib/constants";
import { ExternalLink, Wind, Heart, Activity, Info } from "lucide-react";

export const metadata: Metadata = {
  title: `About — ${APP_NAME}`,
  description: `Learn about Air Quality Index (AQI), pollutants, health guidelines, and data sources used by ${APP_NAME}.`,
};

const HEALTH_GUIDELINES = [
  {
    icon: "🫁",
    title: "Outdoor Activity",
    tip: "When AQI exceeds 100, reduce prolonged outdoor exertion. Above 150, avoid outdoor activities if possible.",
  },
  {
    icon: "🏠",
    title: "Indoor Air Quality",
    tip: "Keep windows closed during high pollution events. Use air purifiers with HEPA filters for better indoor air.",
  },
  {
    icon: "😷",
    title: "Protective Equipment",
    tip: "N95 or KN95 masks can reduce exposure to fine particulate matter during poor air quality events.",
  },
  {
    icon: "👶",
    title: "Sensitive Groups",
    tip: "Children, elderly, and those with respiratory or heart conditions are more vulnerable. Take extra precautions.",
  },
  {
    icon: "🌬️",
    title: "Ventilation Timing",
    tip: "Ventilate your home during times when outdoor air quality is better — usually early morning or after rain.",
  },
  {
    icon: "🚗",
    title: "Reduce Emissions",
    tip: "Use public transport, carpool, or avoid driving during high pollution events to help reduce overall emissions.",
  },
];

const POLLUTANT_SOURCES: Record<string, string> = {
  pm25: "Combustion engines, power plants, wildfires, cooking, industrial processes",
  pm10: "Construction, road dust, pollen, industrial activities, mining",
  o3: "Chemical reactions between NOx and VOCs in sunlight; vehicle exhaust, industrial emissions",
  no2: "Vehicle exhaust, power plants, industrial boilers, off-road equipment",
  so2: "Fossil fuel combustion at power plants, industrial processes, volcanic eruptions",
  co: "Vehicle exhaust, unvented space heaters, faulty furnaces, wildfires",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-3">
            About {APP_NAME}
          </h1>
          <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            Your trusted source for real-time air quality monitoring and health
            information across Southeast Asia and beyond.
          </p>
        </div>

        {/* Section 1: What is AQI */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              What is AQI?
            </h2>
          </div>
          <div className="prose prose-zinc dark:prose-invert max-w-none">
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
              The <strong>Air Quality Index (AQI)</strong> is a standardized metric
              used to communicate how polluted the air is and what associated health
              effects might be of concern. The AQI scale runs from <strong>0 to
              500</strong>, where lower values represent better air quality and
              higher values indicate greater health risk.
            </p>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mt-3">
              AQI is calculated based on the concentration of major air pollutants,
              including particulate matter (PM2.5 and PM10), ground-level ozone,
              nitrogen dioxide, sulfur dioxide, and carbon monoxide. The pollutant
              with the highest sub-index determines the overall AQI reading.
            </p>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mt-3">
              This system is based on the <strong>US EPA AQI standard</strong>,
              which divides air quality into six categories, each with its own color
              code and health recommendations.
            </p>
          </div>
        </section>

        {/* Section 2: AQI Scale Legend */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30">
              <Info className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              AQI Scale Legend
            </h2>
          </div>
          <div className="space-y-3">
            {AQI_CATEGORIES.map((cat) => (
              <div
                key={cat.label}
                className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm"
              >
                <div className="flex items-stretch">
                  {/* Color bar */}
                  <div
                    className="w-2 sm:w-3 flex-shrink-0"
                    style={{ backgroundColor: cat.color }}
                  />
                  <div className="flex-1 p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <div className="flex items-center gap-3">
                        <span
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
                          style={{ backgroundColor: cat.color }}
                        >
                          {cat.range[0]}–{cat.range[1]}
                        </span>
                        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                          {cat.label}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
                      {cat.healthImplications}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Pollutant Guide */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
              <Wind className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              Pollutant Guide
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(POLLUTANTS).map(([key, pollutant]) => (
              <div
                key={key}
                className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 shadow-sm"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      {pollutant.fullName}
                    </h3>
                    <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                      {key} • {pollutant.unit}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-2">
                  {pollutant.description}
                </p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">
                  <span className="font-medium">Sources:</span>{" "}
                  {POLLUTANT_SOURCES[key]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Data Sources */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
              <ExternalLink className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              Data Sources
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href="https://aqicn.org"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 shadow-sm hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <span className="text-lg">🌐</span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    WAQI (aqicn.org)
                  </h3>
                  <p className="text-xs text-zinc-400">World Air Quality Index</p>
                </div>
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Primary data source providing real-time AQI measurements from
                monitoring stations worldwide. Powered by a network of government
                and independent air quality monitoring stations.
              </p>
            </a>

            <a
              href="https://openweathermap.org"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 shadow-sm hover:border-amber-300 dark:hover:border-amber-700 transition-colors"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <span className="text-lg">☀️</span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    OpenWeatherMap
                  </h3>
                  <p className="text-xs text-zinc-400">Weather & Air Pollution API</p>
                </div>
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Supplementary weather data and air pollution forecasts. Provides
                comprehensive meteorological data to enhance air quality analysis
                and predictions.
              </p>
            </a>
          </div>
        </section>

        {/* Section 5: Health Guidelines */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30">
              <Heart className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              Health Guidelines
            </h2>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
            Based on recommendations from the World Health Organization (WHO) and
            the US Environmental Protection Agency (EPA).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HEALTH_GUIDELINES.map((guide) => (
              <div
                key={guide.title}
                className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 shadow-sm"
              >
                <div className="text-2xl mb-2">{guide.icon}</div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
                  {guide.title}
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {guide.tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-zinc-200 dark:border-zinc-800">
          <p className="text-sm text-zinc-400 dark:text-zinc-500">
            Built with{" "}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
            >
              Next.js
            </a>
            , data from{" "}
            <a
              href="https://aqicn.org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
            >
              WAQI
            </a>{" "}
            and{" "}
            <a
              href="https://openweathermap.org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
            >
              OpenWeatherMap
            </a>
          </p>
          <p className="text-xs text-zinc-300 dark:text-zinc-600 mt-2">
            © {new Date().getFullYear()} {APP_NAME}. Air quality data is for
            informational purposes only.
          </p>
        </footer>
      </div>
    </div>
  );
}
