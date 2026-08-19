# RailSense AI — Predictive Maintenance Console

A predictive-maintenance console concept for distributed rail / industrial infrastructure — built for the **Turing track** (AI, data, smart manufacturing, digital transformation) of the Winter University of Engineering Sciences 2026.

Live telemetry (simulated) streams from remote monitored assets, an AI layer scores each stream for failure risk, and the console recommends which spare part to dispatch, from which depot, and by when — before the asset actually fails.

## Pipeline

**Sense → Stream → Predict → Act**

1. **Sense** — edge sensors (vibration, temperature) on-asset, designed for long-range/low-power transmission from sites without cellular coverage (conceptually extends the LoRa/ESP32 architecture from an earlier IoT project, HYDROSCAN).
2. **Stream** — live ingestion into a central pipeline.
3. **Predict** — anomaly-detection scoring against learned failure signatures, producing a risk level and estimated failure window.
4. **Act** — automatic dispatch recommendation: part, nearest depot, and deadline.

This repo implements the **frontend simulation** of that pipeline: a synthetic telemetry engine standing in for real hardware, feeding the same dashboard UI a maintenance controller would actually use.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (scroll-triggered reveals)
- Recharts (live telemetry charts)
- Lightweight EN/RU i18n context (no external service)

## Run locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. The dashboard is at `/dashboard` — telemetry updates every ~1.4s with occasional simulated anomalies that trigger risk alerts and a dispatch recommendation.

## Structure

```
app/
  page.tsx              landing page
  dashboard/page.tsx    live console
  layout.tsx, globals.css
components/              Navbar, Hero, sections, dashboard panels
lib/
  i18n.tsx               EN/RU dictionaries + context
  simulate.ts            synthetic telemetry generator
  useTelemetry.ts        client hook driving the live tick
```

## Notes for extension

- Swap `lib/simulate.ts` for a real MQTT/WebSocket feed from ESP32 + LoRa sensor nodes to make this a fully live system.
- The anomaly-scoring logic in `simulate.ts` is a placeholder; a real deployment would replace it with a trained model (e.g. an isolation forest or LSTM-based anomaly detector) scoring the same telemetry shape.
