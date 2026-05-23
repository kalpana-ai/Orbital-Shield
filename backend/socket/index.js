import { Server } from 'socket.io';
import { config } from '../config/index.js';
import { registerSocketHandlers, setupValkeyPubSubBridge } from './handlers.js';

/**
 * Attach Socket.io with CORS for the Vite frontend.
 */
export function initSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: config.socketCors,
    path: '/socket.io',
  });

  registerSocketHandlers(io);

  return { io, setupBridge: () => setupValkeyPubSubBridge(io) };
}

/**
 * Always emit to connected browsers (used alongside Valkey pub/sub).
 */
export function createBroadcastHelpers(io) {
  return {
    emitSatellites: (payload) => io.emit('satellites:update', payload),
    emitAlerts: (payload) => io.emit('alerts:update', payload),
  };
}
