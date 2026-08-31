"use client";

import dynamic from "next/dynamic";

const AqiMap = dynamic(() => import("@/components/map/AqiMap"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0a0a0f",
        fontFamily: "var(--font-jetbrains), monospace",
      }}
    >
      <div style={{ textAlign: "center" }}>
        {/* Neon spinner */}
        <div
          style={{
            width: "48px",
            height: "48px",
            border: "2px solid rgba(0, 240, 255, 0.1)",
            borderTopColor: "#00f0ff",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
            margin: "0 auto 16px",
            boxShadow: "0 0 10px rgba(0, 240, 255, 0.3), 0 0 20px rgba(0, 240, 255, 0.1)",
          }}
        />
        <p
          style={{
            fontSize: "13px",
            color: "#00f0ff",
            textShadow: "0 0 8px rgba(0, 240, 255, 0.4)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Loading map...
        </p>
      </div>
    </div>
  ),
});

export default function HomePage() {
  return <AqiMap />;
}
