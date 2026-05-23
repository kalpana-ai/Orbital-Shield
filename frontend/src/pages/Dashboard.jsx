import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import GlobeViewport from '../components/GlobeViewport';
import SatellitePanel from '../components/SatellitePanel';
import StatsBar from '../components/StatsBar';
import StatusCard from '../components/StatusCard';
import AlertPanel from '../components/AlertPanel';
import { useOrbitalRealtime } from '../hooks/useOrbitalRealtime';
import { fetchBackendStatus } from '../services/api';

/**
 * Mission control dashboard — globe + fleet panel + system status.
 */
export default function Dashboard() {
  const {
    satellites,
    alerts: collisionAlerts,
    loading: satellitesLoading,
    error: satellitesError,
  } = useOrbitalRealtime();
  const [backendStatus, setBackendStatus] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadStatus() {
      try {
        const data = await fetchBackendStatus();
        if (!cancelled) {
          setBackendStatus(data.status);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to reach backend');
          setBackendStatus(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadStatus();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Layout>
      <div className="flex min-h-0 flex-1 flex-col gap-5">
        <StatsBar satellites={satellites} loading={satellitesLoading} />

        {satellitesError && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 px-4 py-3 text-center text-sm text-amber-200">
            <p>{satellitesError}</p>
            <ol className="mt-2 list-inside list-decimal text-left text-xs text-amber-100/80">
              <li>
                Backend: <code className="text-cyan-300">cd backend && npm run dev</code>
              </li>
              <li>
                Frontend: <code className="text-cyan-300">cd frontend && npm run dev</code>
              </li>
              <li>
                Valkey (real): install Docker, then{' '}
                <code className="text-cyan-300">docker compose up -d</code>
              </li>
            </ol>
          </div>
        )}

        <div className="grid min-h-0 flex-1 gap-5 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px]">
          <GlobeViewport
            satellites={satellites}
            loading={satellitesLoading}
          />

          <aside className="flex min-h-[280px] flex-col gap-4 lg:min-h-0">
            <AlertPanel
              alerts={collisionAlerts}
              loading={satellitesLoading}
            />

            <div className="min-h-0 flex-1 lg:max-h-[calc(100vh-22rem)]">
              <SatellitePanel
                satellites={satellites}
                loading={satellitesLoading}
              />
            </div>

            <StatusCard
              loading={loading}
              error={error}
              message={backendStatus}
            />
          </aside>
        </div>
      </div>
    </Layout>
  );
}
