# Orbital Shield

Space situational awareness dashboard — React frontend, Express backend, Socket.io realtime, Valkey cache.

## Architecture

```
CelesTrak TLE → Backend tracking engine → Valkey (cache + Pub/Sub)
                              ↓
                        Socket.io → React dashboard (globe + alerts)
```

**Backend** propagates orbits (`satellite.js`), runs collision detection, caches state in Valkey, broadcasts via Pub/Sub to Socket.io.

**Frontend** receives `satellites:update` and `alerts:update` events — no local propagation.

## Project structure

```
backend/
  config/       # valkey, tracking, celestrak
  services/     # satellites, alerts, valkey, tracking engine
  socket/       # handlers + pub/sub bridge
  utils/        # TLE parse, orbital math, collision detection

frontend/
  hooks/        # useOrbitalRealtime (Socket.io)
  services/     # api, socket
```

## Getting started

### 1. Valkey (optional — no API keys or passwords)

**You do NOT need any Valkey API key.** Default install has no auth.

```bash
docker compose up -d
```

Runs Valkey on `localhost:6379`. If Docker/Valkey is not running, the app still works (memory cache + Socket.io).

To skip Valkey entirely: `set VALKEY_DISABLED=true` before starting the backend.

### 2. Backend

```bash
cd backend
npm install
npm run dev
```

`http://localhost:5001`

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

`http://localhost:5173`

## Socket.io events

| Event | Payload |
|-------|---------|
| `satellites:update` | `{ satellites: [...], updatedAt }` |
| `alerts:update` | `{ alerts: [...], updatedAt }` |

## API

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/status` | Health check |
| GET | `/api/satellites/tle` | Raw TLE (optional) |

## Environment

| Variable | Default |
|----------|---------|
| `PORT` | `5001` |
| `VALKEY_HOST` | `127.0.0.1` |
| `VALKEY_PORT` | `6379` |
| `CLIENT_ORIGIN` | `http://localhost:5173` |
