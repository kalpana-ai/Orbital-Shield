import { VALKEY_CHANNELS } from '../config/valkey.js';
import { inMemorySubscribe } from '../services/inMemoryPubSub.js';
import {
  getCachedAlerts,
  getCachedSatellitePositions,
  getValkeySubscriber,
  isUsingInMemoryPubSub,
  isValkeyConnected,
} from '../services/valkeyService.js';

function wireChannel(io, channel, eventName) {
  return (message) => {
    try {
      const payload = JSON.parse(message);
      io.emit(eventName, payload);
    } catch (err) {
      console.error(`[Pub/Sub] Invalid payload on ${channel}:`, err.message);
    }
  };
}

/**
 * Forward Valkey (or in-memory) Pub/Sub → Socket.io clients.
 */
export async function setupValkeyPubSubBridge(io) {
  if (!isValkeyConnected()) return;

  if (isUsingInMemoryPubSub()) {
    inMemorySubscribe(
      VALKEY_CHANNELS.SATELLITES,
      wireChannel(io, VALKEY_CHANNELS.SATELLITES, 'satellites:update'),
    );
    inMemorySubscribe(
      VALKEY_CHANNELS.ALERTS,
      wireChannel(io, VALKEY_CHANNELS.ALERTS, 'alerts:update'),
    );
    console.log('[Pub/Sub] In-memory bridge active (use Docker for real Valkey)');
    return;
  }

  const subscriber = getValkeySubscriber();
  if (!subscriber) return;

  await subscriber.subscribe(
    VALKEY_CHANNELS.SATELLITES,
    VALKEY_CHANNELS.ALERTS,
  );
  console.log('[Valkey] Subscribed to satellite + alert channels');

  subscriber.on('message', (channel, message) => {
    if (channel === VALKEY_CHANNELS.SATELLITES) {
      wireChannel(io, channel, 'satellites:update')(message);
    }
    if (channel === VALKEY_CHANNELS.ALERTS) {
      wireChannel(io, channel, 'alerts:update')(message);
    }
  });
}

/**
 * Send cached state when a browser connects.
 */
export function registerSocketHandlers(io) {
  io.on('connection', async (socket) => {
    console.log(`[Socket.io] Client connected: ${socket.id}`);

    try {
      const satellites = await getCachedSatellitePositions();
      const alerts = await getCachedAlerts();

      if (satellites) {
        socket.emit('satellites:update', satellites);
      }
      if (alerts) {
        socket.emit('alerts:update', alerts);
      }
    } catch (err) {
      console.error('[Socket.io] Failed to send initial state:', err.message);
    }

    socket.on('disconnect', () => {
      console.log(`[Socket.io] Client disconnected: ${socket.id}`);
    });
  });
}
