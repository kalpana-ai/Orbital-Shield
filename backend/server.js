import http from 'http';
import express from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import statusRoutes from './routes/status.js';
import satelliteRoutes from './routes/satellites.js';
import { startTrackingEngine } from './services/trackingEngine.js';
import {
  connectValkeyWithRetry,
  enableInMemoryPubSub,
  isValkeyConnected,
  isUsingInMemoryPubSub,
} from './services/valkeyService.js';
import { initSocket, createBroadcastHelpers } from './socket/index.js';

const app = express();

app.use(cors(config.cors));
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    name: 'Orbital Shield API',
    message: 'Backend is running.',
    frontend: 'http://localhost:5173',
    socket: 'ws://localhost:5001/socket.io',
    valkey: isUsingInMemoryPubSub()
      ? 'in-memory (install Docker for real Valkey)'
      : isValkeyConnected()
        ? 'connected'
        : 'disconnected',
    hint: isUsingInMemoryPubSub()
      ? 'docker compose up -d for production Valkey'
      : null,
  });
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    valkey: isValkeyConnected(),
    port: config.port,
  });
});

app.use('/api', statusRoutes);
app.use('/api', satelliteRoutes);

const httpServer = http.createServer(app);
const { io, setupBridge } = initSocket(httpServer);
const broadcast = createBroadcastHelpers(io);

httpServer.listen(config.port, () => {
  console.log(
    `Orbital Shield backend running on http://localhost:${config.port}`,
  );
  console.log(`Socket.io ready at http://localhost:${config.port}/socket.io`);
});

async function bootstrap() {
  console.log('[Valkey] Connecting (required for realtime pub/sub)...');

  let valkeyOk = await connectValkeyWithRetry(5, 1500);

  if (!valkeyOk) {
    enableInMemoryPubSub();
    valkeyOk = true;
  }

  if (valkeyOk) {
    await setupBridge();
  }

  await startTrackingEngine({
    // Always push to Socket.io clients (reliable)
    emitSatellites: (payload) => broadcast.emitSatellites(payload),
    emitAlerts: (payload) => broadcast.emitAlerts(payload),
  });
}

bootstrap().catch((err) => {
  console.error('[Bootstrap] Tracking error:', err.message);
});
