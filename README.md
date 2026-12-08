# JL Sand Suppliers

Marketing site for JL Sand Suppliers, Hyderabad: river sand, M sand, aggregate, red bricks and kankara by lorry.

Built with Vite, React and TypeScript. Motion by GSAP ScrollTrigger and Lenis; 3D by Three.js via React Three Fiber.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build     # type-checks, then outputs to dist/
npm run preview   # serve the production build locally
```

## Deploy

Netlify: build command `npm run build`, publish directory `dist` (set in `netlify.toml`).

## Where things live

- `src/data.ts`: all copy, materials, lorries, FAQs, reviews and areas.
- `src/lib/contact.ts`: phone, email and WhatsApp link helpers.
- `src/components/`: one file per section. 3D scenes (`SandField`, `Pile`, `LorryScene`, `CalcPile`) are lazy-loaded and pause when off-screen.
- `src/index.css`: design tokens and all styles.

## Content to confirm with the client before launch

The 4.8 rating, 312 reviews, 5,000+ projects, 268 areas and the three review quotes were carried over from the previous site.
