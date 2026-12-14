# LocoPulse — Server Down page

A standalone React (Vite) page shown when the LocoPulse API returns **500** or **402**:
"LocoPulse Server Down — unable to handle many requests".

Red maple leaves fall from a branch in the upper-left corner, drifting down and to the
right (pure CSS transforms, disabled under `prefers-reduced-motion`).

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # serve the built files locally
```

## Status code

The code is read from the query string, defaulting to 500:

- `/` or `/?code=500` → HTTP 500 · Internal Server Error
- `/?code=402` → HTTP 402 · Payment Required

To hard-code one instead, edit [src/App.jsx](src/App.jsx) and pass
`<ServerDown statusCode={402} />`.

## Deploy

`dist/` is plain static output — any host works.

- **Netlify / Vercel / Cloudflare Pages**: build command `npm run build`, publish dir `dist`
- **nginx on a VPS**: copy `dist/` to e.g. `/var/www/locopulse-error` and point the
  error pages at it:

  ```nginx
  error_page 500 502 503 504 /error/index.html;
  error_page 402 /error/index.html;

  location /error/ {
      alias /var/www/locopulse-error/;
      internal;
  }
  ```

  `vite.config.js` uses `base: './'`, so the assets resolve from whatever path you serve
  it at — no rebuild needed for a sub-directory.

## Files

- [src/components/ServerDown.jsx](src/components/ServerDown.jsx) — the page (logo, code,
  message, retry button, 30s auto-retry counter, heartbeat line)
- [src/components/FallingLeaves.jsx](src/components/FallingLeaves.jsx) — corner branch +
  26 randomised falling leaves
- [src/index.css](src/index.css) — all styling and keyframes
- [public/locopulse-logo.jpeg](public/locopulse-logo.jpeg) — brand logo
