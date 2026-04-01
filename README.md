# GlobalMarket

GlobalMarket is a full-stack international e-commerce catalog built with React, Express, PostgreSQL, and Redis. It demonstrates production-grade patterns including server-side i18n, Redis response caching, A/B feature flags with sticky session assignment, fuzzy search via PostgreSQL trigrams, and CI/CD to GCP Cloud Run via GitHub Actions with Workload Identity Federation.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS v4, i18next |
| Backend | Node.js, Express 5, TypeScript |
| Database | PostgreSQL 16 (pg_trgm for fuzzy search) |
| Cache | Redis 7 |
| Infra | Docker, GCP Cloud Run, Artifact Registry |
| CI/CD | GitHub Actions |

---

## Architecture

```
Browser
  │  React SPA (i18next, react-router)
  │  Session ID (in-memory, crypto.randomUUID)
  │
  ▼  HTTP /api/*
Express Server (Node 20)
  ├── Locale middleware  (Accept-Language / ?locale=)
  ├── Timing middleware  (logs ms + CACHE HIT/MISS)
  ├── Cache middleware   (Redis, 5 min listings / 10 min details)
  │
  ├── GET /api/products  ──► PostgreSQL (ILIKE or pg_trgm similarity)
  ├── GET /api/flags/:key ──► feature_flags table
  │       └── assignVariant() ──► flag_assignments (sticky, ON CONFLICT DO NOTHING)
  │
  ├── Redis (cache layer, graceful fallback if down)
  └── PostgreSQL (products, feature_flags, flag_assignments)

Feature Flag Flow:
  Client generates sessionId (crypto.randomUUID, kept in React context)
  GET /api/flags/product_card_layout?session_id=<uuid>
    → check flag_assignments (sticky if exists)
    → else: random variant selection, INSERT ON CONFLICT DO NOTHING
    → return { variant: "control" | "variant_a", source: "sticky" | "assigned" | "default" }
```

---

## Feature Flags

| Flag Key | Variants | Effect |
|----------|----------|--------|
| `product_card_layout` | `control` = grid, `variant_a` = list | Changes `ProductGrid` layout |
| `search_algorithm` | `control` = ILIKE, `variant_a` = fuzzy (pg_trgm word_similarity) | Changes product search behavior |

Assignments are **sticky**: the same session always gets the same variant. Race conditions are handled via `ON CONFLICT (flag_key, session_id) DO NOTHING`.

---

## Caching Strategy

- **GET /api/products** — cached in Redis for **5 minutes**. Cache key includes all query params: `products:{locale}:{category}:{search}:{page}:{limit}:{search_mode}`.
- **GET /api/products/:id** — cached for **10 minutes**. Key: `product:{id}:{locale}`.
- If Redis is unreachable, requests fall through to PostgreSQL with a console warning — no crashes.
- Benchmark results: ~25ms cold (DB), ~1ms warm (Redis cache) — **~28x speedup**.

---

## Local Development

### Prerequisites
- Docker Desktop
- Node.js 20+

### 1. Start backing services
```bash
docker-compose up -d
```
PostgreSQL → `localhost:5432`, Redis → `localhost:6379`

### 2. Configure environment
```bash
cp .env.example server/.env
```

### 3. Migrate and seed database
```bash
cd server && npm install && npm run db:migrate
```

### 4. Run dev servers
```bash
# Terminal 1 — API (port 3001)
cd server && npm run dev

# Terminal 2 — UI (port 5173)
cd client && npm install && npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Production Deployment (GCP Cloud Run)

### Manual deploy
```bash
export GCP_PROJECT=your-project-id
export GCP_REGION=us-central1
chmod +x deploy.sh && ./deploy.sh
```

### GitHub Actions CI/CD

On push to `main`, the workflow:
1. Typechecks both client and server
2. Builds and pushes a Docker image to Artifact Registry
3. Deploys to Cloud Run

**Required GitHub Secrets:**

| Secret | Description |
|--------|-------------|
| `GCP_PROJECT_ID` | GCP project ID |
| `GCP_WORKLOAD_IDENTITY_PROVIDER` | Workload identity provider resource name |
| `GCP_SERVICE_ACCOUNT` | Service account email |

**Required GitHub Variables:**

| Variable | Default | Description |
|----------|---------|-------------|
| `GCP_REGION` | `us-central1` | Deployment region |
| `CLOUD_RUN_SERVICE` | `globalmarket` | Cloud Run service name |

`DATABASE_URL` and `REDIS_URL` are read from GCP Secret Manager (`globalmarket-db-url`, `globalmarket-redis-url`).

---

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DATABASE_URL` | Yes | — | PostgreSQL connection string |
| `REDIS_URL` | Yes | — | Redis connection string |
| `PORT` | No | `3001` | Server port (Cloud Run expects `8080`) |
| `NODE_ENV` | No | `development` | Set to `production` to serve static files and hide stack traces |

See [`.env.example`](.env.example) for annotated examples.
