import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { getApplication, Application, ApiDebug } from '@/api/client';

export function StatusPage() {
  const { id } = useParams<{ id: string }>();
  const [search] = useSearchParams();
  const debugEnabled = search.get('debug') === '1';

  const [data, setData] = useState<Application | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [debug, setDebug] = useState<ApiDebug | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      if (!id) return;
      setLoading(true);
      setError(null);
      const res = await getApplication(id);
      setDebug(res.debug);
      if (!cancelled) {
        setLoading(false);
        if (res.ok && res.data) {
          setData(res.data);
        } else {
          setError('Failed to load application');
        }
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <div className="container">
      <div className="card">
        <h1>Application Status</h1>
        {loading && <div>Loading…</div>}
        {error && <div className="error">{error}</div>}
        {data && (
          <div className="grid">
            <div><strong>ID:</strong> {data.id}</div>
            <div><strong>Status:</strong> {data.status}</div>
            <div><strong>Score:</strong> {data.score}</div>
            <div><strong>Product:</strong> {data.product}</div>
          </div>
        )}

        {debugEnabled && debug && (
          <div className="debug">
            <h2>Debug Panel</h2>
            <pre>{JSON.stringify(debug.response, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}


