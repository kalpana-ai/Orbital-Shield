# Valkey setup (Windows)

**No API keys.** Valkey is a local database (like Redis).

## Option A — Docker (recommended for real Valkey)

1. Install [Docker Desktop](https://www.docker.com/products/docker-desktop/)
2. From project folder `HACKATHON4`:

```bash
docker compose up -d
```

3. Restart backend:

```bash
cd backend
npm run dev
```

You should see: `[Valkey] Connected at 127.0.0.1:6379`

## Option B — No Docker (dev fallback)

If Docker is not installed, the backend uses **in-memory pub/sub** with the same architecture. Realtime still works.

Install Docker later and restart backend to switch to real Valkey automatically.

## Start order

```bash
# 1. Valkey (if using Docker)
docker compose up -d

# 2. Backend
cd backend
npm run dev

# 3. Frontend (new terminal)
cd frontend
npm run dev
```

Open: http://localhost:5173
