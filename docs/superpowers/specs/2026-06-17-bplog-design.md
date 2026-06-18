# bplog — Design Spec

Date: 2026-06-17
Status: Approved (design), pending implementation plan
Repo: `dynaum/bplog`
Domain: `bplog.dynaum.com`
License: MIT

## 1. Overview

bplog is a blood-pressure logging Progressive Web App. You log two readings a
day in seconds, tag any symptoms, and view trends over time. A printable report
gives your doctor a clean summary. All data lives on your device. Export and
import cover backup and sharing. The project is open source.

### Goals
- Make twice-daily logging fast and frictionless.
- Capture symptoms ("I felt a headache") with one tap.
- Show clear graphs and visual trends.
- Produce a doctor-ready report.
- Keep data private and on-device.

### Non-goals (v1)
- No accounts, no server, no cloud sync.
- No system push notifications.
- No multi-user support.
- No medication or appointment tracking.

## 2. Tech stack

- React + Vite + TypeScript
- MUI (Material UI), implementing Material 3, as the component and design system
- Roboto + Material Symbols for type and icons
- IndexedDB for storage, via the `idb` wrapper
- `@mui/x-charts` for charts, for visual cohesion with the design system
  (text/table alternatives always present)
- `vite-plugin-pwa` for the service worker, offline support, add-to-home-screen
- `npm` for package management
- GitHub Pages for hosting, with a `CNAME` for `bplog.dynaum.com`
- Vitest + React Testing Library + axe for tests

## 3. Data model

Storage is IndexedDB with two object stores.

### `readings` store

```
Reading {
  id: string            // uuid
  takenAt: string       // ISO datetime, when the reading was measured
  period: "morning" | "evening"
  systolic: number
  diastolic: number
  pulse: number
  tags: string[]        // e.g. ["headache", "dizziness"]
  note: string          // optional free text
  createdAt: string     // ISO datetime, when the record was created
}
```

Indexed by `takenAt` for range queries.

### `settings` store

Key-value preferences:

```
Settings {
  theme: "system" | "light" | "dark"
  defaultTags: string[]   // user-managed symptom chips
  units: "mmHg"           // reserved for future; fixed for v1
}
```

## 4. Screens

1. **Log (home).** Large number inputs for systolic / diastolic / pulse, a
   morning/evening toggle, symptom tag chips, an optional note, and Save. Shows
   today's status, for example "Morning logged, evening pending". This is the
   in-app nudge. No system notifications.
2. **History.** Reverse-chronological list of readings, each color-coded by AHA
   category with a text label. Tap a reading to edit or delete it.
3. **Trends.** Line chart of systolic, diastolic, and pulse over a date range
   (7 / 30 / 90 days / all). Symptom days are marked. Below the chart: summary
   stats (averages, highs and lows, category breakdown).
4. **Report.** Print and PDF-friendly view with a header, summary stats, the
   chart, and a full readings table. Triggers the browser print dialog, which
   becomes "Save as PDF".
5. **Settings.** Export data to a JSON file, import data (merge or replace),
   manage default symptom tags, toggle theme, and clear all data.

Navigation: a bottom tab bar on mobile (Log / History / Trends / More), so
logging is one tap from anywhere. Wider screens use the extra width for Trends
and Report.

## 5. Blood-pressure categories (AHA)

Used for color coding and the summary breakdown.

| Category             | Rule                                          |
|----------------------|-----------------------------------------------|
| Normal               | systolic < 120 and diastolic < 80             |
| Elevated             | systolic 120-129 and diastolic < 80           |
| Stage 1              | systolic 130-139 or diastolic 80-89           |
| Stage 2              | systolic >= 140 or diastolic >= 90            |
| Hypertensive crisis  | systolic > 180 and/or diastolic > 120         |

Color never carries meaning alone. Every category shows a text label. Crisis
adds an icon plus prominent text.

## 6. Layout and visual design

Material Design 3, built with MUI, aiming for a premium feel.

- Clean, calm, clinical but friendly. Generous spacing, large readable numbers
  on the log inputs.
- Material 3 color system from a single seed color, with tonal surfaces and
  elevation. Category colors are mapped into the palette so they stay
  distinguishable in both themes and for color blindness.
- Roboto type scale for clear hierarchy. Material Symbols for icons.
- Premium polish: meaningful Material motion (smooth state and route
  transitions, ripples, container transforms where they help), refined empty
  states, and considered micro-interactions. All motion respects
  `prefers-reduced-motion`.
- Tap targets at least 44x44px.
- Mobile-first single column with a Material bottom navigation bar. Wider
  screens expand Trends and Report and may use a navigation rail.
- Light and dark mode, system default with a manual toggle, both fully themed.

## 7. Accessibility (WCAG 2.1 AA target)

- Semantic HTML throughout: `<main>`, `<nav>`, `<form>`, real `<label>`s,
  `<button>`s.
- All text and category colors meet AA contrast (4.5:1 normal text, 3:1 large
  text and UI components). Verified, not assumed.
- Full keyboard operability, visible focus indicators, logical tab order.
- ARIA only where semantics fall short: a live region announces "Reading
  saved"; the chart exposes a text and table alternative.
- Inputs have associated labels, numeric mobile keyboards, and validation
  messages tied to fields via `aria-describedby`.
- Respects `prefers-reduced-motion` and `prefers-color-scheme`.
- The chart is never the only way to read data. The History list and Report
  table are the accessible equivalents.

## 8. Validation and error handling

- systolic, diastolic, pulse must be positive integers in plausible ranges:
  systolic 40-300, diastolic 20-200, pulse 20-250. Out-of-range values prompt a
  confirm rather than a hard block, since real readings vary.
- Soft warning if systolic <= diastolic, a likely typo.
- Import validates the file shape and reports what it found before applying. The
  user chooses merge or replace.
- IndexedDB failures (private mode, quota exceeded) surface a clear message
  instead of silent data loss.

## 9. Testing

- Unit tests (Vitest) for category logic, validation, and stats.
- Component tests (React Testing Library) for the log form and import/export.
- Accessibility checks (axe) on the main screens in CI.

## 10. Deploy

- GitHub Actions builds the app and publishes to GitHub Pages.
- A `CNAME` file pins `bplog.dynaum.com`.
- The subdomain DNS record is added in the `digitalocean-dns` repo.

## 11. Project structure (proposed)

```
bplog/
  src/
    components/      # shared UI
    screens/         # Log, History, Trends, Report, Settings
    lib/
      db.ts          # IndexedDB access (idb)
      categories.ts  # AHA classification
      stats.ts       # averages, highs/lows, breakdown
      validation.ts  # input checks
      exportImport.ts
    styles/
    main.tsx
  public/
    CNAME
    manifest + icons
  tests/
  index.html
  vite.config.ts
  package.json
```
