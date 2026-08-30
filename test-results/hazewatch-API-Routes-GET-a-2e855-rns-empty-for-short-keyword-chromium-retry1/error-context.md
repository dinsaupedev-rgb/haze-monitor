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
+     "city": "Pooth Khurd",
+     "country": "India",
+     "displayName": "Pooth Khurd, Bawana, Delhi, Delhi, India",
+     "id": "11267",
+     "lat": 28.7757959,
+     "lng": 77.0462514,
+   },
+   Object {
+     "city": "Alipur",
+     "country": "India",
+     "displayName": "Alipur, Delhi, Delhi, India",
+     "id": "11266",
+     "lat": 28.815691,
+     "lng": 77.152491,
+   },
+   Object {
+     "city": "Shaheed Sukhdev College of Business Studies",
+     "country": "India",
+     "displayName": "Shaheed Sukhdev College of Business Studies, Rohini, Delhi, Delhi, India",
+     "id": "10117",
+     "lat": 28.732743,
+     "lng": 77.118788,
+   },
+   Object {
+     "city": "ITI Jahangirpuri",
+     "country": "India",
+     "displayName": "ITI Jahangirpuri, Delhi, Delhi, India",
+     "id": "10113",
+     "lat": 28.733016,
+     "lng": 77.17197,
+   },
+   Object {
+     "city": "Narela",
+     "country": "India",
+     "displayName": "Narela, Delhi, Delhi, India",
+     "id": "10706",
+     "lat": 28.820629,
+     "lng": 77.101099,
+   },
+   Object {
+     "city": "DTU",
+     "country": "India",
+     "displayName": "DTU, Delhi, Delhi, India",
+     "id": "9290",
+     "lat": 28.749722,
+     "lng": 77.116281,
+   },
+   Object {
+     "city": "Burari Crossing",
+     "country": "India",
+     "displayName": "Burari Crossing, Delhi, Delhi, India",
+     "id": "10125",
+     "lat": 28.725646,
+     "lng": 77.203384,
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
+     "city": "Autostrada Sud km 107",
+     "country": "Italy",
+     "displayName": "Autostrada Sud km 107, BrennerLEC, Bolzano Alto Adige, Italy",
+     "id": "10914",
+     "lat": 46.4736128,
+     "lng": 11.3262304,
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
+     "city": "Autobahnauffahrt Innsbruck-Süd Richtung Innsbruck",
+     "country": "Austria",
+     "displayName": "Autobahnauffahrt Innsbruck-Süd Richtung Innsbruck, Austria",
+     "id": "2928",
+     "lat": 47.2395528,
+     "lng": 11.390653,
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
+     "city": "Aboshiku Kaichi Nakamachi",
+     "country": "Japan (網干姫路市)",
+     "displayName": "Aboshiku Kaichi Nakamachi, Himeji, Hyogo Prefecture, Japan (網干姫路市)",
+     "id": "2022",
+     "lat": 34.78922242,
+     "lng": 134.5893189,
+   },
+   Object {
+     "city": "Ategorrieta",
+     "country": "Spain",
+     "displayName": "Ategorrieta, San Sebastián, Donostia, País Vasco, Spain",
+     "id": "6724",
+     "lat": 43.32200000022,
+     "lng": -1.9607000000146,
+   },
+   Object {
+     "city": "Abbotsford A Columbia Street",
+     "country": "Canada",
+     "displayName": "Abbotsford A Columbia Street, British Comlumbia, Canada",
+     "id": "4216",
+     "lat": 49.0215,
+     "lng": -122.3266,
+   },
+   Object {
+     "city": "Atascadero-Lift Station #5",
+     "country": "California",
+     "displayName": "Atascadero-Lift Station #5, San Luis Obispo, California",
+     "id": "8354",
+     "lat": 35.49453,
+     "lng": -120.66617,
+   },
+   Object {
+     "city": "Autostrada Nord - Bressanone",
+     "country": "Italy",
+     "displayName": "Autostrada Nord - Bressanone, Bolzano Alto Adige, Italy",
+     "id": "10915",
+     "lat": 46.7642246,
+     "lng": 11.6416671,
+   },
+   Object {
+     "city": "Atascadero Lift Station #5",
+     "country": "California",
+     "displayName": "Atascadero Lift Station #5, San Luis Obispo, California",
+     "id": "9060",
+     "lat": 35.49453,
+     "lng": -120.66617,
+   },
+   Object {
+     "city": "Ashburn - Broad Run High School",
+     "country": "USA",
+     "displayName": "Ashburn - Broad Run High School, Northern Virginia, USA",
+     "id": "5337",
+     "lat": 39.02473,
+     "lng": -77.48925,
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