# Zandr Media Group — Full-Stack Showcase

Full-stack portfolio & agency platform for **Zandr Media Group** (founded by **Zevi & Rivka Carlebach** in Jerusalem), split for **Vercel** (React + Vite frontend) and **Render** (hardened Express API backend).

## Security Architecture
- **No Exposed Source Maps (`sourcemap: false`)**: `client/vite.config.js` disables source maps and minifies all production JS/CSS so DevTools **Sources** never exposes original `.jsx` code.
- **Hardened Render API**: `helmet` security headers, strict `cors` allowlist (`CLIENT_ORIGIN`), `express-rate-limit` throttling, `16kb` JSON payload cap, `X-Powered-By` disabled, and zero stack-trace leaks in production.
- **Vercel Security Headers**: `client/vercel.json` enforces `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and strict `Referrer-Policy`.

## 1. Deploy Backend to Render
1. Push this repository to GitHub (`git init && git add . && git commit -m "Initial commit"`).
2. In Render, create a **New Web Service** (or use `render.yaml` Blueprint) pointing to `server/`.
3. Set environment variables:
   - `NODE_ENV=production`
   - `CLIENT_ORIGIN=https://your-vercel-domain.vercel.app`
   - `ADMIN_TOKEN=<strong-random-secret>`

## 2. Deploy Frontend to Vercel
1. In Vercel, import the same GitHub repository and set **Root Directory** to `client`.
2. Set environment variable:
   - `VITE_API_URL=https://your-render-service.onrender.com`
3. Deploy. Vercel runs `npm run build` (`vite build`) with `sourcemap: false`.

## Local Development
```bash
# Terminal 1 — Backend
cd server && cp .env.example .env && npm install && npm run dev

# Terminal 2 — Frontend
cd client && cp .env.example .env && npm install && npm run dev
```
