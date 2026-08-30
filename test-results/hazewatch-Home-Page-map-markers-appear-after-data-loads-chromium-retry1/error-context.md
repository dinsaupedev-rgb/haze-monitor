# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hazewatch.spec.ts >> Home Page (/) >> map markers appear after data loads
- Location: tests\hazewatch.spec.ts:115:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.leaflet-interactive').first()
Expected: visible
Timeout: 20000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 20000ms
  - waiting for locator('.leaflet-interactive').first()

```

```yaml
- banner:
  - link "🌫️ HazeWatch":
    - /url: /
  - navigation:
    - link "Map":
      - /url: /
    - link "Compare":
      - /url: /compare
    - link "About":
      - /url: /about
  - button "Switch to light mode": ☀️
- main:
  - button "Zoom in"
  - button "Zoom out"
  - link "Leaflet":
    - /url: https://leafletjs.com
  - text: ©
  - link "CARTO":
    - /url: https://carto.com/
  - text: ©
  - link "OpenStreetMap":
    - /url: https://www.openstreetmap.org/copyright
  - img
  - textbox "Search cities..."
- alert
```

# Test source

```ts
  19  |     expect(first).toHaveProperty("lat");
  20  |     expect(first).toHaveProperty("lng");
  21  |   });
  22  | 
  23  |   test("GET /api/aqi/search returns empty for short keyword", async ({
  24  |     request,
  25  |   }) => {
  26  |     const res = await request.get("/api/aqi/search?keyword=a");
  27  |     expect(res.ok()).toBeTruthy();
  28  |     const body = await res.json();
  29  |     expect(body.results).toEqual([]);
  30  |   });
  31  | 
  32  |   test("GET /api/aqi/city/singapore-singapore returns AQI data", async ({
  33  |     request,
  34  |   }) => {
  35  |     const res = await request.get("/api/aqi/city/singapore-singapore");
  36  |     expect(res.ok()).toBeTruthy();
  37  |     const body = await res.json();
  38  |     expect(body).toHaveProperty("city");
  39  |     expect(body).toHaveProperty("aqi");
  40  |     expect(typeof body.aqi).toBe("number");
  41  |     expect(body).toHaveProperty("measurements");
  42  |     expect(Array.isArray(body.measurements)).toBeTruthy();
  43  |     expect(body.measurements.length).toBeGreaterThan(0);
  44  |   });
  45  | 
  46  |   test("GET /api/aqi/city/kualalumpur-malaysia returns KL data", async ({
  47  |     request,
  48  |   }) => {
  49  |     const res = await request.get("/api/aqi/city/kualalumpur-malaysia");
  50  |     expect(res.ok()).toBeTruthy();
  51  |     const body = await res.json();
  52  |     expect(body.city).toContain("Kuala Lumpur");
  53  |     expect(body.aqi).toBeGreaterThan(0);
  54  |   });
  55  | 
  56  |   test("GET /api/aqi/city/invalid-slug returns 404", async ({ request }) => {
  57  |     const res = await request.get("/api/aqi/city/xyznonexistent-zzz");
  58  |     expect(res.status()).toBe(404);
  59  |   });
  60  | 
  61  |   test("GET /api/aqi/bounds returns stations", async ({ request }) => {
  62  |     const res = await request.get(
  63  |       "/api/aqi/bounds?lat1=-1&lng1=99&lat2=8&lng2=105"
  64  |     );
  65  |     expect(res.ok()).toBeTruthy();
  66  |     const body = await res.json();
  67  |     expect(body.stations).toBeDefined();
  68  |     expect(Array.isArray(body.stations)).toBeTruthy();
  69  |     expect(body.stations.length).toBeGreaterThan(0);
  70  |     const station = body.stations[0];
  71  |     expect(station).toHaveProperty("id");
  72  |     expect(station).toHaveProperty("stationName");
  73  |     expect(station).toHaveProperty("lat");
  74  |     expect(station).toHaveProperty("lng");
  75  |     expect(station).toHaveProperty("aqi");
  76  |     expect(typeof station.lat).toBe("number");
  77  |     expect(typeof station.lng).toBe("number");
  78  |   });
  79  | 
  80  |   test("GET /api/aqi/bounds returns 400 without params", async ({
  81  |     request,
  82  |   }) => {
  83  |     const res = await request.get("/api/aqi/bounds");
  84  |     expect(res.status()).toBe(400);
  85  |   });
  86  | });
  87  | 
  88  | // ─── Page Tests ──────────────────────────────────────────────────────
  89  | 
  90  | test.describe("Home Page (/)", () => {
  91  |   test("loads and shows the map", async ({ page }) => {
  92  |     await page.goto("/");
  93  |     // Wait for the map container to appear (leaflet)
  94  |     const map = page.locator(".leaflet-container");
  95  |     await expect(map).toBeVisible({ timeout: 15_000 });
  96  |   });
  97  | 
  98  |   test("has correct title", async ({ page }) => {
  99  |     await page.goto("/");
  100 |     await expect(page).toHaveTitle(/HazeWatch/);
  101 |   });
  102 | 
  103 |   test("header contains navigation links", async ({ page }) => {
  104 |     await page.goto("/");
  105 |     // Check nav links exist
  106 |     await expect(page.getByRole("link", { name: /Map/i }).first()).toBeVisible();
  107 |     await expect(
  108 |       page.getByRole("link", { name: /Compare/i }).first()
  109 |     ).toBeVisible();
  110 |     await expect(
  111 |       page.getByRole("link", { name: /About/i }).first()
  112 |     ).toBeVisible();
  113 |   });
  114 | 
  115 |   test("map markers appear after data loads", async ({ page }) => {
  116 |     await page.goto("/");
  117 |     // Wait for markers to load (may take a few seconds)
  118 |     const markers = page.locator(".leaflet-interactive");
> 119 |     await expect(markers.first()).toBeVisible({ timeout: 20_000 });
      |                                   ^ Error: expect(locator).toBeVisible() failed
  120 |   });
  121 | });
  122 | 
  123 | test.describe("City Detail Page (/city/[slug])", () => {
  124 |   test("shows AQI data for Kuala Lumpur", async ({ page }) => {
  125 |     await page.goto("/city/kualalumpur-malaysia");
  126 |     // Should show the city name
  127 |     await expect(page.getByText(/Kuala Lumpur/i).first()).toBeVisible({
  128 |       timeout: 15_000,
  129 |     });
  130 |     // Should show an AQI value (number)
  131 |     const aqiText = page.locator("text=/\\d+/").first();
  132 |     await expect(aqiText).toBeVisible({ timeout: 15_000 });
  133 |   });
  134 | 
  135 |   test("has a back link to home", async ({ page }) => {
  136 |     await page.goto("/city/singapore-singapore");
  137 |     const backLink = page.getByRole("link", { name: /back|map|home/i });
  138 |     await expect(backLink.first()).toBeVisible({ timeout: 15_000 });
  139 |   });
  140 | 
  141 |   test("shows pollutant cards", async ({ page }) => {
  142 |     await page.goto("/city/kualalumpur-malaysia");
  143 |     // Should show pollutant names
  144 |     await expect(page.getByText(/PM2\\.?5/i).first()).toBeVisible({
  145 |       timeout: 15_000,
  146 |     });
  147 |   });
  148 | });
  149 | 
  150 | test.describe("Compare Page (/compare)", () => {
  151 |   test("loads with search input", async ({ page }) => {
  152 |     await page.goto("/compare");
  153 |     // Should show a search input
  154 |     const searchInput = page.getByPlaceholder(/search/i);
  155 |     await expect(searchInput).toBeVisible();
  156 |   });
  157 | 
  158 |   test("shows empty state message", async ({ page }) => {
  159 |     await page.goto("/compare");
  160 |     await expect(
  161 |       page.getByText(/search.*add.*cities/i).first()
  162 |     ).toBeVisible();
  163 |   });
  164 | });
  165 | 
  166 | test.describe("About Page (/about)", () => {
  167 |   test("loads and shows AQI info", async ({ page }) => {
  168 |     await page.goto("/about");
  169 |     await expect(page.getByText(/About HazeWatch/i).first()).toBeVisible();
  170 |     await expect(page.getByText(/AQI/i).first()).toBeVisible();
  171 |   });
  172 | 
  173 |   test("shows data source attribution", async ({ page }) => {
  174 |     await page.goto("/about");
  175 |     await expect(page.getByText(/WAQI/i).first()).toBeVisible();
  176 |     await expect(page.getByText(/OpenWeatherMap/i).first()).toBeVisible();
  177 |   });
  178 | 
  179 |   test("shows AQI category legend", async ({ page }) => {
  180 |     await page.goto("/about");
  181 |     await expect(page.getByText(/Good/i).first()).toBeVisible();
  182 |     await expect(page.getByText(/Hazardous/i).first()).toBeVisible();
  183 |   });
  184 | });
  185 | 
  186 | test.describe("Navigation", () => {
  187 |   test("can navigate between all pages", async ({ page }) => {
  188 |     // Start at home
  189 |     await page.goto("/");
  190 |     await expect(page.locator(".leaflet-container")).toBeVisible({
  191 |       timeout: 15_000,
  192 |     });
  193 | 
  194 |     // Navigate to Compare
  195 |     await page.getByRole("link", { name: /Compare/i }).first().click();
  196 |     await expect(page).toHaveURL(/compare/);
  197 |     await expect(page.getByPlaceholder(/search/i)).toBeVisible();
  198 | 
  199 |     // Navigate to About
  200 |     await page.getByRole("link", { name: /About/i }).first().click();
  201 |     await expect(page).toHaveURL(/about/);
  202 |     await expect(page.getByText(/About HazeWatch/i).first()).toBeVisible();
  203 | 
  204 |     // Navigate back to Map (Home)
  205 |     await page.getByRole("link", { name: /Map/i }).first().click();
  206 |     await expect(page).toHaveURL("/");
  207 |     await expect(page.locator(".leaflet-container")).toBeVisible({
  208 |       timeout: 15_000,
  209 |     });
  210 |   });
  211 | });
  212 | 
```