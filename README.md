# AYLANA frontend demo

A Next.js demo for a waste collection and recycling platform. The public homepage at `/` leads into the operations dashboard at `/dashboard`.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo scope

The dashboard includes a real Three.js 3D map with orbit, pan, zoom, clickable vehicle and collection-point labels, object focus, route and point layers, district labels, rotation controls, and an overhead 2D mode. Drag to rotate, right-drag or use two fingers to pan, and scroll or pinch to zoom. Click a map label or a 3D object to inspect it; click open ground to clear the selection. Keyboard users can select the labels. A lightweight SVG map remains as a fallback when WebGL is unavailable. The scene renders on interaction and demo steps, with capped pixel density on smaller screens.

Choose a normal, peak-load, or alert scenario, then play, pause, step, or reset the simulation. These controls update KPIs, vehicle progress, map positions, charts, material totals, notifications, and recommendations. Vehicle search, map selection, chart period, navigation panels, and the demo assistant are interactive. All operational data and AI text are illustrative. The document picker in the AI panel accepts a local filename but does not analyze the file.

This is a frontend concept. No backend, real GPS, GIS, CRM, or AI service is connected.
