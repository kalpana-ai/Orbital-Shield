/**
 * Valkey (Redis-compatible) connection and key/channel names.
 */

export const valkeyConfig = {
  host: process.env.VALKEY_HOST || '127.0.0.1',
  port: Number(process.env.VALKEY_PORT) || 6379,
  password: process.env.VALKEY_PASSWORD || undefined,
};

/** String keys for cached state */
export const VALKEY_KEYS = {
  SATELLITES: 'orbital:satellites:positions',
  ALERTS: 'orbital:alerts:recent',
};

/** Pub/Sub channels — subscribers push updates to Socket.io clients */
export const VALKEY_CHANNELS = {
  SATELLITES: 'orbital:channel:satellites',
  ALERTS: 'orbital:channel:alerts',
};

/** Keep the last N alerts in the recent list */
export const MAX_STORED_ALERTS = 50;
