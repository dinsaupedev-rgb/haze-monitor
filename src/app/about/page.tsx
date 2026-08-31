"use client";

import type { Metadata } from "next";
import { AQI_CATEGORIES, POLLUTANTS, APP_NAME } from "@/lib/constants";
import { ExternalLink, Wind, Heart, Activity, Info } from "lucide-react";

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

const SECTION_COLORS = {
  activity: "#00f0ff",
  info: "#f0ff00",
  wind: "#39ff14",
  link: "#b400ff",
  heart: "#ff0040",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen cyber-grid-bg" style={{ backgroundColor: "#0a0a0f" }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1
            className="text-4xl font-bold mb-3 glitch-text neon-text-cyan"
            data-text={`About ${APP_NAME}`}
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            About {APP_NAME}
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto opacity-50"
            style={{ color: "#8b8ba0" }}
          >
            Your trusted source for real-time air quality monitoring and health
            information across Southeast Asia and beyond.
          </p>
        </div>

        {/* Neon divider */}
        <div
          className="h-[1px] w-full mb-12"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.4), rgba(180, 0, 255, 0.4), transparent)",
          }}
        />

        {/* Section 1: What is AQI */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="p-2 rounded-lg"
              style={{
                backgroundColor: `${SECTION_COLORS.activity}10`,
                border: `1px solid ${SECTION_COLORS.activity}25`,
              }}
            >
              <Activity className="w-5 h-5" style={{ color: SECTION_COLORS.activity }} />
            </div>
            <h2
              className="text-2xl font-semibold neon-text-cyan"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              What is AQI?
            </h2>
          </div>
          <div className="cyber-glass p-6">
            <p className="leading-relaxed opacity-80" style={{ color: "#b0b0c0" }}>
              The <strong style={{ color: "#00f0ff" }}>Air Quality Index (AQI)</strong> is a standardized metric
              used to communicate how polluted the air is and what associated health
              effects might be of concern. The AQI scale runs from <strong style={{ color: "#00f0ff" }}>0 to
              500</strong>, where lower values represent better air quality and
              higher values indicate greater health risk.
            </p>
            <p className="leading-relaxed mt-3 opacity-80" style={{ color: "#b0b0c0" }}>
              AQI is calculated based on the concentration of major air pollutants,
              including particulate matter (PM2.5 and PM10), ground-level ozone,
              nitrogen dioxide, sulfur dioxide, and carbon monoxide. The pollutant
              with the highest sub-index determines the overall AQI reading.
            </p>
            <p className="leading-relaxed mt-3 opacity-80" style={{ color: "#b0b0c0" }}>
              This system is based on the <strong style={{ color: "#00f0ff" }}>US EPA AQI standard</strong>,
              which divides air quality into six categories, each with its own color
              code and health recommendations.
            </p>
          </div>
        </section>

        {/* Section 2: AQI Scale Legend */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="p-2 rounded-lg"
              style={{
                backgroundColor: `${SECTION_COLORS.info}10`,
                border: `1px solid ${SECTION_COLORS.info}25`,
              }}
            >
              <Info className="w-5 h-5" style={{ color: SECTION_COLORS.info }} />
            </div>
            <h2
              className="text-2xl font-semibold neon-text-cyan"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              AQI Scale Legend
            </h2>
          </div>
          <div className="space-y-3">
            {AQI_CATEGORIES.map((cat) => (
              <div
                key={cat.label}
                className="rounded-xl overflow-hidden transition-all duration-200 hover:scale-[1.005]"
                style={{
                  backgroundColor: "rgba(13, 13, 26, 0.7)",
                  border: `1px solid ${cat.color}30`,
                  boxShadow: `0 0 8px ${cat.color}10`,
                }}
              >
                <div className="flex items-stretch">
                  {/* Color bar with glow */}
                  <div
                    className="w-2 sm:w-3 flex-shrink-0"
                    style={{
                      backgroundColor: cat.color,
                      boxShadow: `0 0 8px ${cat.color}50, 0 0 16px ${cat.color}25`,
                    }}
                  />
                  <div className="flex-1 p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <div className="flex items-center gap-3">
                        <span
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold"
                          style={{
                            backgroundColor: `${cat.color}20`,
                            border: `1px solid ${cat.color}50`,
                            color: cat.color,
                            textShadow: `0 0 4px ${cat.color}40`,
                            fontFamily: "var(--font-jetbrains), monospace",
                          }}
                        >
                          {cat.range[0]}–{cat.range[1]}
                        </span>
                        <h3
                          className="text-base font-semibold"
                          style={{ color: "#e0e0e0" }}
                        >
                          {cat.label}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-1.5 text-sm opacity-50" style={{ color: "#8b8ba0" }}>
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
            <div
              className="p-2 rounded-lg"
              style={{
                backgroundColor: `${SECTION_COLORS.wind}10`,
                border: `1px solid ${SECTION_COLORS.wind}25`,
              }}
            >
              <Wind className="w-5 h-5" style={{ color: SECTION_COLORS.wind }} />
            </div>
            <h2
              className="text-2xl font-semibold neon-text-cyan"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              Pollutant Guide
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(POLLUTANTS).map(([key, pollutant]) => (
              <div
                key={key}
                className="cyber-glass p-5"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-base font-semibold" style={{ color: "#e0e0e0" }}>
                      {pollutant.fullName}
                    </h3>
                    <p
                      className="text-xs font-medium uppercase tracking-wider opacity-40"
                      style={{
                        color: "#00f0ff",
                        fontFamily: "var(--font-jetbrains), monospace",
                      }}
                    >
                      {key} • {pollutant.unit}
                    </p>
                  </div>
                </div>
                <p className="text-sm mb-2 opacity-70" style={{ color: "#b0b0c0" }}>
                  {pollutant.description}
                </p>
                <p className="text-xs opacity-40" style={{ color: "#8b8ba0", fontFamily: "var(--font-jetbrains), monospace" }}>
                  <span className="font-medium" style={{ color: "#00f0ff" }}>Sources:</span>{' '}
                  {POLLUTANT_SOURCES[key]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Data Sources */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="p-2 rounded-lg"
              style={{
                backgroundColor: `${SECTION_COLORS.link}10`,
                border: `1px solid ${SECTION_COLORS.link}25`,
              }}
            >
              <ExternalLink className="w-5 h-5" style={{ color: SECTION_COLORS.link }} />
            </div>
            <h2
              className="text-2xl font-semibold neon-text-cyan"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              Data Sources
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href="https://aqicn.org"
              target="_blank"
              rel="noopener noreferrer"
              className="group cyber-glass p-5 transition-all duration-200"
              style={{ textDecoration: "none" }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: "rgba(0, 240, 255, 0.08)",
                    border: "1px solid rgba(0, 240, 255, 0.15)",
                  }}
                >
                  <span className="text-lg">🌐</span>
                </div>
                <div>
                  <h3
                    className="text-base font-semibold neon-text-cyan transition-colors"
                    style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  >
                    WAQI (aqicn.org)
                  </h3>
                  <p className="text-xs opacity-40" style={{ color: "#8b8ba0" }}>
                    World Air Quality Index
                  </p>
                </div>
              </div>
              <p className="text-sm opacity-50" style={{ color: "#8b8ba0" }}>
                Primary data source providing real-time AQI measurements from
                monitoring stations worldwide. Powered by a network of government
                and independent air quality monitoring stations.
              </p>
            </a>

            <a
              href="https://openweathermap.org"
              target="_blank"
              rel="noopener noreferrer"
              className="group cyber-glass p-5 transition-all duration-200"
              style={{ textDecoration: "none" }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: "rgba(240, 255, 0, 0.08)",
                    border: "1px solid rgba(240, 255, 0, 0.15)",
                  }}
                >
                  <span className="text-lg">☀️</span>
                </div>
                <div>
                  <h3
                    className="text-base font-semibold transition-colors"
                    style={{
                      color: "#f0ff00",
                      textShadow: "0 0 6px rgba(240, 255, 0, 0.3)",
                      fontFamily: "var(--font-jetbrains), monospace",
                    }}
                  >
                    OpenWeatherMap
                  </h3>
                  <p className="text-xs opacity-40" style={{ color: "#8b8ba0" }}>
                    Weather & Air Pollution API
                  </p>
                </div>
              </div>
              <p className="text-sm opacity-50" style={{ color: "#8b8ba0" }}>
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
            <div
              className="p-2 rounded-lg"
              style={{
                backgroundColor: `${SECTION_COLORS.heart}10`,
                border: `1px solid ${SECTION_COLORS.heart}25`,
              }}
            >
              <Heart className="w-5 h-5" style={{ color: SECTION_COLORS.heart }} />
            </div>
            <h2
              className="text-2xl font-semibold neon-text-cyan"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              Health Guidelines
            </h2>
          </div>
          <p className="text-sm mb-4 opacity-40" style={{ color: "#8b8ba0" }}>
            Based on recommendations from the World Health Organization (WHO) and
            the US Environmental Protection Agency (EPA).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HEALTH_GUIDELINES.map((guide) => (
              <div
                key={guide.title}
                className="cyber-glass p-5"
              >
                <div className="text-2xl mb-2">{guide.icon}</div>
                <h3
                  className="text-base font-semibold mb-1"
                  style={{ color: "#e0e0e0" }}
                >
                  {guide.title}
                </h3>
                <p className="text-sm opacity-50" style={{ color: "#8b8ba0" }}>
                  {guide.tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer
          className="text-center py-8"
          style={{ borderTop: "1px solid rgba(0, 240, 255, 0.08)" }}
        >
          <p
            className="text-sm opacity-40"
            style={{ color: "#8b8ba0" }}
          >
            Built with{" "}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="neon-text-cyan"
              style={{ opacity: 0.8 }}
            >
              Next.js
            </a>
            , data from{" "}
            <a
              href="https://aqicn.org"
              target="_blank"
              rel="noopener noreferrer"
              className="neon-text-cyan"
              style={{ opacity: 0.8 }}
            >
              WAQI
            </a>{" "}
            and{" "}
            <a
              href="https://openweathermap.org"
              target="_blank"
              rel="noopener noreferrer"
              className="neon-text-cyan"
              style={{ opacity: 0.8 }}
            >
              OpenWeatherMap
            </a>
          </p>
          <p
            className="text-xs mt-2 opacity-20"
            style={{ color: "#4a4a6a" }}
          >
            © {new Date().getFullYear()} {APP_NAME}. Air quality data is for
            informational purposes only.
          </p>
        </footer>
      </div>
    </div>
  );
}
