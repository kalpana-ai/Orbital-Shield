import Redis from 'ioredis';
import {
  MAX_STORED_ALERTS,
  VALKEY_CHANNELS,
  VALKEY_KEYS,
  valkeyConfig,
} from '../config/valkey.js';
import { inMemoryPublish } from './inMemoryPubSub.js';

let client = null;
let subscriber = null;
let isConnected = false;
/** True when using in-memory pub/sub (no Docker Valkey) */
let usingInMemoryPubSub = false;

const memoryStore = {
  satellites: null,
  alerts: null,
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createRedisClient() {
  const redis = new Redis({
    host: valkeyConfig.host,
    port: valkeyConfig.port,
    password: valkeyConfig.password,
    lazyConnect: true,
    maxRetriesPerRequest: 1,
    retryStrategy: () => null,
    enableOfflineQueue: false,
    connectTimeout: 5000,
  });

  redis.on('error', () => {
    // Swallow — handled in connect/retry logic
  });

  return redis;
}

async function destroyClients() {
  if (client) {
    await client.quit().catch(() => client.disconnect());
    client = null;
  }
  if (subscriber) {
    await subscriber.quit().catch(() => subscriber.disconnect());
    subscriber = null;
  }
  isConnected = false;
  usingInMemoryPubSub = false;
}

/**
 * Single connection attempt to Valkey (no API key required by default).
 */
export async function connectValkey() {
  await destroyClients();

  if (process.env.VALKEY_DISABLED === 'true') {
    console.warn('[Valkey] Disabled via VALKEY_DISABLED=true');
    return false;
  }

  const publisher = createRedisClient();

  try {
    await publisher.connect();
    await publisher.ping();

    const sub = createRedisClient();
    await sub.connect();
    await sub.ping();

    client = publisher;
    subscriber = sub;
    isConnected = true;

    console.log(
      `[Valkey] Connected at ${valkeyConfig.host}:${valkeyConfig.port}`,
    );
    return true;
  } catch (err) {
    await publisher.quit().catch(() => publisher.disconnect());
    isConnected = false;
    return false;
  }
}

/**
 * Retry until Valkey is up (Docker) — important for realtime pub/sub.
 */
export async function connectValkeyWithRetry(maxAttempts = 20, delayMs = 2000) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const ok = await connectValkey();
    if (ok) return true;

    console.warn(
      `[Valkey] Attempt ${attempt}/${maxAttempts} failed — start Valkey: docker compose up -d`,
    );

    if (attempt < maxAttempts) {
      await sleep(delayMs);
    }
  }

  return false;
}

/**
 * After real Valkey fails — enable in-memory pub/sub so realtime still works.
 */
export function enableInMemoryPubSub() {
  usingInMemoryPubSub = true;
  isConnected = true;
  console.warn(
    '[Valkey] Using in-memory pub/sub (install Docker Desktop, then: docker compose up -d)',
  );
  return true;
}

export function isUsingInMemoryPubSub() {
  return usingInMemoryPubSub;
}

export function getValkeySubscriber() {
  return subscriber;
}

export function isValkeyConnected() {
  return isConnected;
}

export async function cacheSatellitePositions(payload) {
  memoryStore.satellites = payload;
  if (!isConnected || !client) return;

  await client.set(VALKEY_KEYS.SATELLITES, JSON.stringify(payload));
}

export async function getCachedSatellitePositions() {
  if (isConnected && client) {
    const raw = await client.get(VALKEY_KEYS.SATELLITES);
    if (raw) return JSON.parse(raw);
  }
  return memoryStore.satellites;
}

export async function storeAlerts(alertPayload) {
  memoryStore.alerts = alertPayload;
  if (!isConnected || !client) return;

  await client.set(VALKEY_KEYS.ALERTS, JSON.stringify(alertPayload));

  if (alertPayload.alerts?.length) {
    const pipeline = client.pipeline();
    const seen = new Set();

    for (const alert of alertPayload.alerts) {
      if (seen.has(alert.id)) continue;
      seen.add(alert.id);
      pipeline.lpush(`${VALKEY_KEYS.ALERTS}:history`, JSON.stringify(alert));
    }

    pipeline.ltrim(`${VALKEY_KEYS.ALERTS}:history`, 0, MAX_STORED_ALERTS - 1);
    await pipeline.exec();
  }
}

export async function getCachedAlerts() {
  if (isConnected && client) {
    const raw = await client.get(VALKEY_KEYS.ALERTS);
    if (raw) return JSON.parse(raw);
  }
  return memoryStore.alerts;
}

export async function publishSatelliteUpdate(payload) {
  const message = JSON.stringify(payload);

  if (usingInMemoryPubSub) {
    inMemoryPublish(VALKEY_CHANNELS.SATELLITES, message);
    return;
  }

  if (!isConnected || !client) return;
  await client.publish(VALKEY_CHANNELS.SATELLITES, message);
}

export async function publishAlertUpdate(payload) {
  const message = JSON.stringify(payload);

  if (usingInMemoryPubSub) {
    inMemoryPublish(VALKEY_CHANNELS.ALERTS, message);
    return;
  }

  if (!isConnected || !client) return;
  await client.publish(VALKEY_CHANNELS.ALERTS, message);
}

export { VALKEY_CHANNELS };
