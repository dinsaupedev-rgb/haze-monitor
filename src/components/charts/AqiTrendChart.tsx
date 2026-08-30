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

const COLORS = [
  "#3b82f6", // blue
  "#ef4444", // red
  "#22c55e", // green
  "#f59e0b", // amber
  "#8b5cf6", // violet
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
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-md px-3 py-2">
      <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-xs font-medium" style={{ color: entry.color }}>
          {entry.name}: AQI {entry.value}
        </p>
      ))}
    </div>
  );
}

export default function AqiTrendChart({ data, cities, height = 300, className = "" }: AqiTrendChartProps) {
  if (!data.length || !cities.length) {
    return (
      <div className={`w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-8 shadow-sm flex items-center justify-center ${className}`} style={{ height }}>
        <p className="text-neutral-400 dark:text-neutral-500 text-sm">No trend data available</p>
      </div>
    );
  }

  const cityColors = cities.map((c, i) => c.color || COLORS[i % COLORS.length]);

  return (
    <div className={`w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 shadow-sm ${className}`}>
      <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-4">
        24 h Trend
      </h3>
      <div style={{ height: height - 50 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" strokeOpacity={0.15} />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              tickLine={false}
              axisLine={false}
              domain={[0, "auto"]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: "11px" }} />
            {cities.map((city, i) => (
              <Line
                key={city.slug}
                type="monotone"
                dataKey={city.slug}
                name={city.name}
                stroke={cityColors[i]}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, stroke: cityColors[i], strokeWidth: 2, fill: "#fff" }}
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
