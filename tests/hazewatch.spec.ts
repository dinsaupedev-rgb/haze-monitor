import { test, expect } from "@playwright/test";

// ─── API Tests ───────────────────────────────────────────────────────

test.describe("API Routes", () => {
  test("GET /api/aqi/search returns results for a keyword", async ({
    request,
  }) => {
    const res = await request.get("/api/aqi/search?keyword=singapore");
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.results).toBeDefined();
    expect(Array.isArray(body.results)).toBeTruthy();
    expect(body.results.length).toBeGreaterThan(0);
    const first = body.results[0];
    expect(first).toHaveProperty("id");
    expect(first).toHaveProperty("displayName");
    expect(first).toHaveProperty("lat");
    expect(first).toHaveProperty("lng");
  });

  test("GET /api/aqi/search requires minimum 1 char keyword", async ({
    request,
  }) => {
    const res = await request.get("/api/aqi/search?keyword=");
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    // Empty keyword returns 400 or empty results
    expect(body.results.length).toBe(0);
  });

  test("GET /api/aqi/city/singapore-singapore returns AQI data", async ({
    request,
  }) => {
    const res = await request.get("/api/aqi/city/singapore-singapore");
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body).toHaveProperty("city");
    expect(body).toHaveProperty("aqi");
    expect(typeof body.aqi).toBe("number");
    expect(body).toHaveProperty("measurements");
    expect(Array.isArray(body.measurements)).toBeTruthy();
    expect(body.measurements.length).toBeGreaterThan(0);
  });

  test("GET /api/aqi/city/kualalumpur-malaysia returns KL data", async ({
    request,
  }) => {
    const res = await request.get("/api/aqi/city/kualalumpur-malaysia");
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.city).toContain("Kuala Lumpur");
    expect(body.aqi).toBeGreaterThan(0);
  });

  test("GET /api/aqi/city/invalid-slug returns 404", async ({ request }) => {
    const res = await request.get("/api/aqi/city/xyznonexistent-zzz");
    expect(res.status()).toBe(404);
  });

  test("GET /api/aqi/bounds returns stations", async ({ request }) => {
    const res = await request.get(
      "/api/aqi/bounds?lat1=-1&lng1=99&lat2=8&lng2=105"
    );
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.stations).toBeDefined();
    expect(Array.isArray(body.stations)).toBeTruthy();
    expect(body.stations.length).toBeGreaterThan(0);
    const station = body.stations[0];
    expect(station).toHaveProperty("id");
    expect(station).toHaveProperty("stationName");
    expect(station).toHaveProperty("lat");
    expect(station).toHaveProperty("lng");
    expect(station).toHaveProperty("aqi");
    expect(typeof station.lat).toBe("number");
    expect(typeof station.lng).toBe("number");
  });

  test("GET /api/aqi/bounds returns 400 without params", async ({
    request,
  }) => {
    const res = await request.get("/api/aqi/bounds");
    expect(res.status()).toBe(400);
  });
});

// ─── Page Tests ──────────────────────────────────────────────────────

test.describe("Home Page (/)", () => {
  test("loads and shows the map", async ({ page }) => {
    await page.goto("/");
    const map = page.locator(".leaflet-container");
    await expect(map).toBeVisible({ timeout: 15_000 });
  });

  test("has correct title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/HazeWatch/);
  });

  test("header contains navigation links", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /Map/i }).first()).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Compare/i }).first()
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /About/i }).first()
    ).toBeVisible();
  });

  test("map markers appear after initial load", async ({ page }) => {
    await page.goto("/");
    // Wait for the map container
    await expect(page.locator(".leaflet-container")).toBeVisible({
      timeout: 15_000,
    });
    // Leaflet SVG circles (CircleMarker) render as SVG <circle> with class leaflet-interactive
    // or as <path> in SVG overlay. Check for either SVG overlay or interactive elements.
    const svgOverlay = page.locator("svg.leaflet-zoom-animated");
    await expect(svgOverlay).toBeVisible({ timeout: 20_000 });
    // After initial bounds fetch, there should be SVG circle elements
    const circles = page.locator("svg.leaflet-zoom-animated circle");
    await expect(circles.first()).toBeVisible({ timeout: 20_000 });
  });
});

test.describe("City Detail Page (/city/[slug])", () => {
  test("shows AQI data for Kuala Lumpur", async ({ page }) => {
    await page.goto("/city/kualalumpur-malaysia");
    await expect(page.getByText(/Kuala Lumpur/i).first()).toBeVisible({
      timeout: 15_000,
    });
    // AQI value should be visible
    await expect(page.locator("text=/\\d+/").first()).toBeVisible({
      timeout: 15_000,
    });
  });

  test("has a back link to home", async ({ page }) => {
    await page.goto("/city/singapore-singapore");
    const backLink = page.getByRole("link", { name: /back|map|home/i });
    await expect(backLink.first()).toBeVisible({ timeout: 15_000 });
  });

  test("shows pollutant cards", async ({ page }) => {
    await page.goto("/city/kualalumpur-malaysia");
    // Pollutant cards show abbreviated names like "pm25", "pm10", "o3" etc.
    await expect(page.getByText("pm25").first()).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.getByText("pm10").first()).toBeVisible({
      timeout: 5_000,
    });
  });
});

test.describe("Compare Page (/compare)", () => {
  test("loads with search input", async ({ page }) => {
    await page.goto("/compare");
    const searchInput = page.getByPlaceholder(/search/i);
    await expect(searchInput).toBeVisible();
  });

  test("shows empty state message", async ({ page }) => {
    await page.goto("/compare");
    await expect(
      page.getByText(/search.*add.*cities/i).first()
    ).toBeVisible();
  });
});

test.describe("About Page (/about)", () => {
  test("loads and shows AQI info", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByText(/About HazeWatch/i).first()).toBeVisible();
    await expect(page.getByText(/AQI/i).first()).toBeVisible();
  });

  test("shows data source attribution", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByText(/WAQI/i).first()).toBeVisible();
    await expect(page.getByText(/OpenWeatherMap/i).first()).toBeVisible();
  });

  test("shows AQI category legend", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByText(/Good/i).first()).toBeVisible();
    await expect(page.getByText(/Hazardous/i).first()).toBeVisible();
  });
});

test.describe("Navigation", () => {
  test("can navigate between all pages", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".leaflet-container")).toBeVisible({
      timeout: 15_000,
    });

    await page.getByRole("link", { name: /Compare/i }).first().click();
    await expect(page).toHaveURL(/compare/);
    await expect(page.getByPlaceholder(/search/i)).toBeVisible();

    await page.getByRole("link", { name: /About/i }).first().click();
    await expect(page).toHaveURL(/about/);
    await expect(page.getByText(/About HazeWatch/i).first()).toBeVisible();

    await page.getByRole("link", { name: /Map/i }).first().click();
    await expect(page).toHaveURL("/");
    await expect(page.locator(".leaflet-container")).toBeVisible({
      timeout: 15_000,
    });
  });
});
