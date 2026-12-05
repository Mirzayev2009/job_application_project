# AYLANA frontend demo

A Next.js demo for a waste collection and recycling platform. The public homepage at `/` leads into the operations dashboard at `/dashboard`.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo scope

The dashboard includes a real Three.js 3D map with orbit, pan, zoom, selectable vehicles and collection points, route and point layers, and an overhead 2D mode. A lightweight SVG map remains as a fallback when WebGL is unavailable. The app also has vehicle search and focused panels for workers, collection points, recycling, analytics, and AI concepts. All operational data and AI text are illustrative. The document picker in the AI panel accepts a local filename but does not analyze the file.

This is a frontend concept. No backend, real GPS, GIS, CRM, or AI service is connected.
