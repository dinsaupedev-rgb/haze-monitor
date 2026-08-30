# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hazewatch.spec.ts >> API Routes >> GET /api/aqi/search returns empty for short keyword
- Location: tests\hazewatch.spec.ts:23:7

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -   1
+ Received  + 170

- Array []
+ Array [
+   Object {
+     "city": "Hiranocho Shigeta",
+     "country": "Japan (西神神戸市西区)",
+     "displayName": "Hiranocho Shigeta, Hyogo Prefecture, Japan (西神神戸市西区)",
+     "id": "2018",
+     "lat": 34.715731,
+     "lng": 135.000726,
+   },
+   Object {
+     "city": "Akebonocho",
+     "country": "Japan (西自動車神戸市西区)",
+     "displayName": "Akebonocho, Hyogo Prefecture, Japan (西自動車神戸市西区)",
+     "id": "3381",
+     "lat": 34.669469,
+     "lng": 134.97961,
+   },
+   Object {
+     "city": "Oji",
+     "country": "Japan (王子明石市)",
+     "displayName": "Oji, Akashi, Hyogo Prefecture, Japan (王子明石市)",
+     "id": "2030",
+     "lat": 34.65311276,
+     "lng": 134.9803571,
+   },
+   Object {
+     "city": "Hayashisakicho",
+     "country": "Japan (林崎明石市)",
+     "displayName": "Hayashisakicho, Akashi, Hyogo Prefecture, Japan (林崎明石市)",
+     "id": "2031",
+     "lat": 34.648916,
+     "lng": 134.971795,
+   },
+   Object {
+     "city": "Hiraiso",
+     "country": "Japan (垂水自動車神戸市垂水区)",
+     "displayName": "Hiraiso, Hyogo Prefecture, Japan (垂水自動車神戸市垂水区)",
+     "id": "2015",
+     "lat": 34.6281937,
+     "lng": 135.0586547,
+   },
+   Object {
+     "city": "Omachi",
+     "country": "Japan (垂水神戸市垂水区)",
+     "displayName": "Omachi, Hyogo Prefecture, Japan (垂水神戸市垂水区)",
+     "id": "2534",
+     "lat": 34.628936,
+     "lng": 135.064818,
+   },
+   Object {
+     "city": "South Ayrshire Ayr Harbour",
+     "country": "United Kingdom",
+     "displayName": "South Ayrshire Ayr Harbour, United Kingdom",
+     "id": "6020",
+     "lat": 55.470162,
+     "lng": -4.633681,
+   },
+   Object {
+     "city": "South Ayrshire Ayr High St",
+     "country": "United Kingdom",
+     "displayName": "South Ayrshire Ayr High St, United Kingdom",
+     "id": "6021",
+     "lat": 55.464531,
+     "lng": -4.631673,
+   },
+   Object {
+     "city": "Shimotakatsu",
+     "country": "Japan (土浦保健所土浦市)",
+     "displayName": "Shimotakatsu, Tsuchiura, Ibaraki, Japan (土浦保健所土浦市)",
+     "id": "2276",
+     "lat": 36.0706952,
+     "lng": 140.1909628,
+   },
+   Object {
+     "city": "Nakamuraminami",
+     "country": "Japan (土浦中村南土浦市)",
+     "displayName": "Nakamuraminami, Tsuchiura-shi, Ibaraki-ken, Japan (土浦中村南土浦市)",
+     "id": "11528",
+     "lat": 36.0437281,
+     "lng": 140.1674756,
+   },
+   Object {
+     "city": "Schwartenberg",
+     "country": "Germany",
+     "displayName": "Schwartenberg, Germany",
+     "id": "10900",
+     "lat": 50.5425641,
+     "lng": 12.7792228,
+   },
+   Object {
+     "city": "Uchinomaki",
+     "country": "Japan (阿蘇保健所阿蘇市)",
+     "displayName": "Uchinomaki, Aso, Kumamoto, Japan (阿蘇保健所阿蘇市)",
+     "id": "3801",
+     "lat": 32.9714846,
+     "lng": 131.0496641,
+   },
+   Object {
+     "city": "Alter Rathausplatz",
+     "country": "Austria",
+     "displayName": "Alter Rathausplatz, Volksschule Schulweg (B70: 90m), Austria",
+     "id": "4741",
+     "lat": 47.06333,
+     "lng": 15.086667,
+   },
+   Object {
+     "city": "Autostrada Sud km 103",
+     "country": "Italy",
+     "displayName": "Autostrada Sud km 103, BrennerLEC, Bolzano Alto Adige, Italy",
+     "id": "10913",
+     "lat": 46.4736128,
+     "lng": 11.3262304,
+   },
+   Object {
+     "city": "Autostrada Sud km 107",
+     "country": "Italy",
+     "displayName": "Autostrada Sud km 107, BrennerLEC, Bolzano Alto Adige, Italy",
+     "id": "10914",
+     "lat": 46.4736128,
+     "lng": 11.3262304,
+   },
+   Object {
+     "city": "Arunothai (Sub-district Health Promoting Hospital)",
+     "country": "Thailand (รพ.สต. อรุโณทัย ต. เมืองนะ จ. เชียงใหม่)",
+     "displayName": "Arunothai (Sub-district Health Promoting Hospital), Thailand (รพ.สต. อรุโณทัย ต. เมืองนะ จ. เชียงใหม่)",
+     "id": "11388",
+     "lat": 19.7454402,
+     "lng": 98.9660808,
+   },
+   Object {
+     "city": "Autobahnauffahrt Innsbruck-Süd Richtung Innsbruck",
+     "country": "Austria",
+     "displayName": "Autobahnauffahrt Innsbruck-Süd Richtung Innsbruck, Austria",
+     "id": "2928",
+     "lat": 47.2395528,
+     "lng": 11.390653,
+   },
+   Object {
+     "city": "Aboshiku Kaichi Nakamachi",
+     "country": "Japan (網干姫路市)",
+     "displayName": "Aboshiku Kaichi Nakamachi, Himeji, Hyogo Prefecture, Japan (網干姫路市)",
+     "id": "2022",
+     "lat": 34.78922242,
+     "lng": 134.5893189,
+   },
+   Object {
+     "city": "Avda. Tolosa",
+     "country": "Spain",
+     "displayName": "Avda. Tolosa, San Sebastián, Donostia, País Vasco, Spain",
+     "id": "6725",
+     "lat": 43.309399999989,
+     "lng": -2.0108999996749,
+   },
+   Object {
+     "city": "Arboretum – Water Facility",
+     "country": "South Africa",
+     "displayName": "Arboretum – Water Facility, King Cetshwayo, South Africa",
+     "id": "11579",
+     "lat": -28.761003,
+     "lng": 32.07862,
+   },
+   Object {
+     "city": "Ategorrieta",
+     "country": "Spain",
+     "displayName": "Ategorrieta, San Sebastián, Donostia, País Vasco, Spain",
+     "id": "6724",
+     "lat": 43.32200000022,
+     "lng": -1.9607000000146,
+   },
+ ]
```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | 
  3   | // ─── API Tests ───────────────────────────────────────────────────────
  4   | 
  5   | test.describe("API Routes", () => {
  6   |   test("GET /api/aqi/search returns results for a keyword", async ({
  7   |     request,
  8   |   }) => {
  9   |     const res = await request.get("/api/aqi/search?keyword=singapore");
  10  |     expect(res.ok()).toBeTruthy();
  11  |     const body = await res.json();
  12  |     expect(body.results).toBeDefined();
  13  |     expect(Array.isArray(body.results)).toBeTruthy();
  14  |     expect(body.results.length).toBeGreaterThan(0);
  15  |     // Each result should have required fields
  16  |     const first = body.results[0];
  17  |     expect(first).toHaveProperty("id");
  18  |     expect(first).toHaveProperty("displayName");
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
> 29  |     expect(body.results).toEqual([]);
      |                          ^ Error: expect(received).toEqual(expected) // deep equality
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
  119 |     await expect(markers.first()).toBeVisible({ timeout: 20_000 });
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
```