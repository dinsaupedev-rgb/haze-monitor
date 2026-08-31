"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid hydration mismatch by rendering a placeholder until mounted
  if (!mounted) {
    return (
      <button
        className="flex h-9 w-9 items-center justify-center rounded-full text-lg transition-all"
        style={{
          backgroundColor: "rgba(0, 240, 255, 0.08)",
          border: "1px solid rgba(0, 240, 255, 0.15)",
        }}
        aria-label="Toggle theme"
        disabled
      >
        <span className="opacity-50">☀️</span>
      </button>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex h-9 w-9 items-center justify-center rounded-full text-lg transition-all hover:scale-110"
      style={{
        backgroundColor: "rgba(0, 240, 255, 0.08)",
        border: "1px solid rgba(0, 240, 255, 0.2)",
        boxShadow: "0 0 6px rgba(0, 240, 255, 0.1)",
      }}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}
