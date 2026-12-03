# Solar System — 8 IT Projects

An interactive 3D portfolio concept that connects eight frontend application demos through an animated solar system. Select a planet to explore a different interface.

## Projects

| Planet | Demo |
| --- | --- |
| Mercury | E-commerce store |
| Venus | Online courses |
| Earth | Streaming service |
| Mars | Analytics dashboard |
| Jupiter | Social network |
| Saturn | IT company website |
| Uranus | Weather app |
| Neptune | Music player |

## Technology stack

React, TypeScript, Vite, Three.js, React Three Fiber, Drei, Framer Motion, React Router, Zustand, Recharts and CSS.

## Highlights

- Interactive 3D navigation and animated transitions
- Lazy-loaded routes for the eight demos
- Shared state management with Zustand and browser persistence for selected features
- Loading and error boundary components

## Run locally

Use Node.js 22.12 or later in the 22.x series (or a compatible newer version) and npm.

```bash
npm ci
npm run dev
```

To create and inspect a production build:

```bash
npm run build
npm run preview
```

## Deployment

Deploy the repository as a Vite project on Vercel. Build command: `npm run build`; output directory: `dist`. The included `vercel.json` supports direct links to planet routes.

## Demo scope

This is a frontend portfolio demonstration, not eight production services. The application uses local demo data and client-side state. The weather information is simulated; the streaming interface does not provide actual video playback. The current interface is primarily in Russian.

## Status

Source structure reviewed; production build and browser testing should be completed before publishing. No backend or external API is required by the inspected application code.
