/**
 * Dev fallback when Docker/Valkey is not installed (Windows without Docker).
 * Same publish/subscribe pattern as Valkey — swap to real Valkey when available.
 */

const listeners = new Map();

export function inMemoryPublish(channel, message) {
  const handlers = listeners.get(channel) || [];
  for (const handler of handlers) {
    handler(message);
  }
}

export function inMemorySubscribe(channel, handler) {
  if (!listeners.has(channel)) {
    listeners.set(channel, []);
  }
  listeners.get(channel).push(handler);
}

export function clearInMemoryPubSub() {
  listeners.clear();
}
