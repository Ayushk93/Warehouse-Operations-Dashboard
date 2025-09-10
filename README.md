<div align="center">
	<h1>Warehouse Operations Dashboard (Prototype)</h1>
	<p><strong>Next-generation Warehouse-as-a-Service front-end prototype</strong><br/>Real-time shipments monitoring built with Next.js (App Router), React-Bootstrap & Chart.js.</p>
</div>

## ✨ Features

- Mock authentication (login issues a hard‑coded JWT stored in localStorage + cookie).
- Route protection via `middleware.ts` (guards `/dashboard`).
- Real-time shipment stream (simulated WebSocket using timed random status mutations).
- Shipments table:
	- Filter by status, search by Shipment ID (debounced), sortable columns with indicators.
	- Status badges with deterministic colors.
	- Empty state illustration.
- Live status distribution chart (bar / pie toggle) using `react-chartjs-2` & deterministic color mapping.
- Centralized data layer via `ShipmentsProvider` (single source of truth, no duplicate polling).
- Accessible improvements: aria-sort, loading states, button grouping.

## 🗂 Tech Stack
| Layer | Tools |
|-------|-------|
| Framework | Next.js 15 (App Router) |
| UI | React-Bootstrap, Bootstrap 5 |
| Charts | Chart.js + react-chartjs-2 |
| State / Data | Custom hook + React Context (`useShipments` / `ShipmentsProvider`) |
| Auth (mock) | LocalStorage + Cookie + Middleware |

## 🚀 Quick Start

```bash
git clone <repo-url>
cd ui-mock
npm install
npm run dev
```

Open http://localhost:3000

1. Go to /login (or click login redirect) and submit credentials (any values are accepted).
2. You are redirected to /dashboard.
3. Watch shipment statuses change every 5 seconds and the chart update.

## 🔐 Authentication Flow (Prototype)
| Step | Action |
|------|--------|
| Login | Form stores mock token in localStorage + `jwt` cookie |
| Middleware | Checks cookie; redirects to `/login?redirect=/dashboard` if absent |
| Client Guard | Dashboard validates token client-side before rendering |

For production replace with Identity Platform tokens (HttpOnly secure cookies or server session).

## 🔄 Real-Time Simulation
The `useShipments` hook:
1. Seeds an initial static dataset after a small artificial delay.
2. Every 5s randomly picks a shipment and flips its status to a different one.
3. Context provider broadcasts updates to table + chart simultaneously.

Swap strategy later with:
- WebSocket / SSE: Replace mutation interval with inbound event handler.
- gRPC push (Cloud Run) or Pub/Sub via WebSocket gateway.

## 📁 Key Directories
```
app/
	login/               # Mock login route
	dashboard/           # Protected dashboard UI
	api/shipments/       # Mock API (initial sample, now superseded by in‑memory simulation)
	hooks/useShipments.ts# Real-time simulation logic
	context/ShipmentsContext.tsx
	components/          # Presentational + UI components
	types/shipments.ts   # Domain types & status colors
middleware.ts          # Auth route protection
```

## 📊 Chart Color Mapping
Defined once in `types/shipments.ts` (`STATUS_COLORS`) ensuring stable colors:
| Status | Color |
|--------|-------|
| In Transit | #36A2EB |
| Delivered | #4BC0C0 |
| Pending | #FFCE56 |

## 🧪 Potential Next Steps
- Integrate real Identity Platform auth (replace mock token generator).
- Add manual status update controls & optimistic UI.
- Persist filters & chart type via URL query or localStorage.
- WebSocket backend adapter (replace timer mutation).
- Add Vitest/RTL tests for hook + table sorting/filter logic.
- Add dark mode + theming (custom Bootstrap build or CSS variables).

## ⚠️ Prototype Notes
This code is a functional prototype, not production hardened (no SSR auth sealing, no rate limiting, no backend persistence). Treat as a scaffold for further integration with Cloud Run APIs and Identity Platform.

## 📝 License
Prototype – adjust or add a license file as needed.

---
Happy building! Contributions and enhancements welcome.
