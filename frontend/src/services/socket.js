import { io } from 'socket.io-client';

/**
 * Connect via Vite proxy in dev (same origin) or direct URL in production.
 */
function resolveSocketUrl() {
  if (import.meta.env.VITE_SOCKET_URL) {
    return import.meta.env.VITE_SOCKET_URL;
  }
  // Dev: Vite proxies /socket.io → backend :5001
  if (import.meta.env.DEV) {
    return window.location.origin;
  }
  return 'http://localhost:5001';
}

let socketInstance = null;

export function getSocket() {
  if (!socketInstance) {
    socketInstance = io(resolveSocketUrl(), {
      path: '/socket.io',
      autoConnect: false,
      transports: ['polling', 'websocket'],
      reconnection: true,
      reconnectionAttempts: 20,
      reconnectionDelay: 1500,
    });
  }
  return socketInstance;
}

export function connectSocket() {
  const socket = getSocket();
  if (!socket.connected) {
    socket.connect();
  }
  return socket;
}

export function disconnectSocket() {
  if (socketInstance?.connected) {
    socketInstance.disconnect();
  }
}
