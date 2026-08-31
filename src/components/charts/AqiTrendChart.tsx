"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export interface TrendDataPoint {
  time: string;
  [citySlug: string]: number | string;
}

interface AqiTrendChartProps {
  data: TrendDataPoint[];
  cities: Array<{ slug: string; name: string; color: string }>;
  height?: number;
  className?: string;
}

const NEON_COLORS = [
  "#00f0ff", // cyan
  "#ff00aa", // pink
  "#b400ff", // purple
  "#39ff14", // green
  "#f0ff00", // yellow
];

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div
      style={{
        backgroundColor: "rgba(13, 13, 26, 0.95)",
        border: "1px solid rgba(0, 240, 255, 0.3)",
        borderRadius: "10px",
        boxShadow: "0 0 12px rgba(0, 240, 255, 0.15), 0 4px 20px rgba(0, 0, 0, 0.5)",
        padding: "10px 14px",
        backdropFilter: "blur(8px)",
      }}
    >
      <p
        style={{
          fontSize: "11px",
          color: "#8b8ba0",
          marginBottom: "4px",
          fontFamily: "var(--font-jetbrains), monospace",
        }}
      >
        {label}
      </p>
      {payload.map((entry) => (
        <p
          key={entry.name}
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: entry.color,
            textShadow: `0 0 6px ${entry.color}60`,
            fontFamily: "var(--font-jetbrains), monospace",
          }}
        >
          {entry.name}: AQI {entry.value}
        </p>
      ))}
    </div>
  );
}

export default function AqiTrendChart({ data, cities, height = 300, className = "" }: AqiTrendChartProps) {
  if (!data.length || !cities.length) {
    return (
      <div
        className={`w-full cyber-glass p-8 flex items-center justify-center ${className}`}
        style={{ height }}
      >
        <p className="opacity-40 text-sm" style={{ color: "#8b8ba0" }}>
          No trend data available
        </p>
      </div>
    );
  }

  const cityColors = cities.map((c, i) => c.color || NEON_COLORS[i % NEON_COLORS.length]);

  return (
    <div className={`w-full cyber-glass p-4 ${className}`}>
      <h3
        className="text-sm font-semibold mb-4 uppercase tracking-wider neon-text-cyan"
        style={{ fontFamily: "var(--font-jetbrains), monospace" }}
      >
        24 h Trend
      </h3>
      <div style={{ height: height - 50 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(0, 240, 255, 0.06)"
              strokeOpacity={1}
            />
            <XAxis
              dataKey="time"
              tick={{
                fontSize: 10,
                fill: "#4a4a6a",
                fontFamily: "var(--font-jetbrains), monospace",
              }}
              tickLine={false}
              axisLine={{ stroke: "rgba(0, 240, 255, 0.08)" }}
            />
            <YAxis
              tick={{
                fontSize: 10,
                fill: "#4a4a6a",
                fontFamily: "var(--font-jetbrains), monospace",
              }}
              tickLine={false}
              axisLine={{ stroke: "rgba(0, 240, 255, 0.08)" }}
              domain={[0, "auto"]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{
                fontSize: "11px",
                color: "#8b8ba0",
                fontFamily: "var(--font-jetbrains), monospace",
              }}
            />
            {cities.map((city, i) => (
              <Line
                key={city.slug}
                type="monotone"
                dataKey={city.slug}
                name={city.name}
                stroke={cityColors[i]}
                strokeWidth={2.5}
                dot={false}
                activeDot={{
                  r: 5,
                  stroke: cityColors[i],
                  strokeWidth: 2,
                  fill: "#0a0a0f",
                  filter: `drop-shadow(0 0 4px ${cityColors[i]})`,
                }}
                style={{
                  filter: `drop-shadow(0 0 4px ${cityColors[i]}60)`,
                }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/**
 * Generate mock 24-hour AQI trend data from a current AQI value.
 * Creates 24 data points with ±15% variation around the base AQI.
 */
export function generateMockTrend(baseAqi: number): TrendDataPoint[] {
  const data: TrendDataPoint[] = [];
  const now = new Date();

  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const hour = time.getHours().toString().padStart(2, "0");
    const variation = Math.round((Math.random() - 0.5) * baseAqi * 0.3);
    data.push({
      time: `${hour}:00`,
      value: Math.max(0, Math.min(500, baseAqi + variation)),
    });
  }

  return data;
}
