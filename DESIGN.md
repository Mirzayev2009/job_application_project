# AYLANA demo design

The demo has two distinct modes connected by one identity.

## Public homepage
- Purpose: establish the recycling story and lead visitors into the app.
- Visual world: deep forest green, lime accents, an architectural facility image, large Uzbek display type, restrained orbital geometry.
- Main action: “Demoni ko‘rish” opens `/dashboard`.
- Motion: GSAP entrance and scroll parallax on desktop; mobile and reduced-motion views remain immediately readable.

## Operations dashboard
- Purpose: scan the city operation and explore sample vehicles, collection points, workers, material flow, and AI concepts.
- Visual world: pale sage workspace, white operational panels, dark forest sidebar, lime active states. Data remains legible ahead of decoration.
- Map: Three.js scene with real 3D buildings, trucks, bins, trees, facility structures, routes, district labels, camera orbit, pan, zoom, raycast selection, projected clickable labels, explicit rotation buttons, focus shortcuts, and an overhead mode. Selecting an object flies the camera closer and opens its detail card. Static geometry uses instancing, and the scene renders on interaction and demo steps. A vector fallback remains for devices without WebGL. It is a concept map, not a GIS or live tracking integration.
- Navigation: sidebar selection changes the heading and relevant right-side module. Map markers, fleet rows, worker rows, collection points, notifications, and recommendations focus relevant map objects.
- Simulation: scenario selector and play, pause, step, reset controls update KPIs, trucks, charts, materials, notifications, and assistant answers from one local data snapshot.
- Data: every figure, location, status, recommendation, and product outcome is illustrative.

## Shared rules
- Local Geist font files support offline builds.
- Lucide icons use a consistent stroke system.
- Primary body color is forest ink; interactive accents are lime or muted green.
- Focus rings, reduced motion, keyboard marker activation, and mobile layouts are part of the shipped UI.
