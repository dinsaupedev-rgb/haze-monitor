"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Map" },
  { href: "/compare", label: "Compare" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        backgroundColor: "rgba(10, 10, 15, 0.85)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(0, 240, 255, 0.12)",
        boxShadow: "0 1px 15px rgba(0, 0, 0, 0.5), 0 1px 0 rgba(0, 240, 255, 0.08)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo with glitch effect */}
        <Link href="/" className="flex items-center gap-2 group">
          <span
            className="text-xl font-bold tracking-tight glitch-text neon-text-cyan"
            data-text="🌫️ HazeWatch"
            style={{ fontFamily: "var(--font-jetbrains), monospace" }}
          >
            🌫️ HazeWatch
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "neon-text-cyan"
                    : "text-zinc-400 hover:text-cyan-300"
                }`}
                style={{
                  fontFamily: "var(--font-jetbrains), monospace",
                  backgroundColor: isActive
                    ? "rgba(0, 240, 255, 0.08)"
                    : "transparent",
                  boxShadow: isActive
                    ? "0 0 10px rgba(0, 240, 255, 0.15), inset 0 0 10px rgba(0, 240, 255, 0.05)"
                    : "none",
                }}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-8 rounded-full"
                    style={{
                      backgroundColor: "#00f0ff",
                      boxShadow: "0 0 6px #00f0ff, 0 0 12px #00f0ff",
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right side: Theme Toggle + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Hamburger for mobile */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:hidden"
            style={{
              color: mobileOpen ? "#00f0ff" : "#9ca3af",
              backgroundColor: mobileOpen ? "rgba(0, 240, 255, 0.08)" : "transparent",
            }}
            aria-label="Toggle mobile menu"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileOpen && (
        <nav
          className="md:hidden px-4 py-3"
          style={{
            borderTop: "1px solid rgba(0, 240, 255, 0.1)",
            backgroundColor: "rgba(10, 10, 15, 0.95)",
          }}
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive ? "neon-text-cyan" : "text-zinc-400 hover:text-cyan-300"
                }`}
                style={{
                  fontFamily: "var(--font-jetbrains), monospace",
                  backgroundColor: isActive ? "rgba(0, 240, 255, 0.08)" : "transparent",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
