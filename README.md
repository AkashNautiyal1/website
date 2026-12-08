# Akash Nautiyal / Personal website

A minimal portfolio with a ShaderGradient background. The content is static HTML:
it appears immediately and remains usable without JavaScript or WebGL. There is
no loading screen.

## Development

Use Node.js 22.12 or newer.

```sh
npm ci
npm start
```

```sh
npm run build
npm run preview
```

## Azure Static Web Apps (Free plan)

The GitHub Actions workflow builds with Node.js 22 and uploads only `dist`.
No API, server-side rendering, paid service, or runtime Node.js server is needed.
Vite includes both HTML pages and copies the Azure routing/header configuration,
robots.txt, and sitemap.xml into the deployment output.

For a separate Azure build integration, use:

- App location: `/`
- API location: leave empty
- Build command: `npm run build:azure`
- Output location: `dist`

Unknown URLs serve the custom 404 with HTTP status 404. This is a single-page
portfolio with fragment links, not a client-routed SPA. Only fingerprinted assets
get immutable caching; HTML and configuration must revalidate.

## Background and accessibility

`gradient.jsx` uses [ShaderGradient](https://github.com/ruucm/shadergradient),
React 19, and React Three Fiber 9. The supplied colors, lighting, geometry,
camera, and animation settings are preserved. `pixelDensity` and `fov` belong
to `ShaderGradientCanvas` in the current API. Editor/export-only settings
(`format`, `frameRate`, `destination`, `embedMode`, and helper visibility) are
not runtime renderer props; `frameRate={10}` does not cap live rendering.

The background stays fixed behind every section, respects reduced-motion
preferences, can be paused in the footer, and suspends continuous rendering
when the browser tab is hidden.
A CSS gradient remains behind the canvas if WebGL fails, with a footer status
and a console error. The site uses a single dark theme, with no theme toggle or
saved theme preference. The third section is a compact company-and-title list.

The configured 3D lighting does not require external HDR files. Scripts and
gradient dependencies are bundled locally; only Google Fonts are requested
externally, with system font fallbacks.
