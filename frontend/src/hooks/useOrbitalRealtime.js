import { useEffect, useRef, useState } from 'react';
import { connectSocket, disconnectSocket, getSocket } from '../services/socket';
import { playHighAlertSound } from '../utils/alertSound';

/**
 * Live satellites + alerts from backend Socket.io (Valkey-backed on server).
 */
export function useOrbitalRealtime() {
  const [satellites, setSatellites] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [connected, setConnected] = useState(false);
  const knownHighAlertIds = useRef(new Set());

  useEffect(() => {
    const socket = connectSocket();

    const onConnect = () => {
      setConnected(true);
      setLoading(false);
      setError(null);
    };

    const onDisconnect = () => {
      setConnected(false);
    };

    const onConnectError = (err) => {
      setLoading(false);
      setConnected(false);
      setError(
        `Realtime offline — start Valkey (docker compose up -d) then backend (cd backend && npm run dev). ${err?.message || ''}`.trim(),
      );
    };

    const onSatellites = (payload) => {
      setSatellites(payload?.satellites || []);
      setLoading(false);
      setError(null);
    };

    const onAlerts = (payload) => {
      const list = payload?.alerts || [];
      setAlerts(list);

      const highIds = list
        .filter((alert) => alert.dangerLevel === 'HIGH')
        .map((alert) => alert.id);

      for (const id of highIds) {
        if (!knownHighAlertIds.current.has(id)) {
          playHighAlertSound();
        }
      }

      knownHighAlertIds.current = new Set(highIds);
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('connect_error', onConnectError);
    socket.on('satellites:update', onSatellites);
    socket.on('alerts:update', onAlerts);

    if (!socket.connected) {
      socket.connect();
    }

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('connect_error', onConnectError);
      socket.off('satellites:update', onSatellites);
      socket.off('alerts:update', onAlerts);
      disconnectSocket();
    };
  }, []);

  return { satellites, alerts, loading, error, connected };
}
