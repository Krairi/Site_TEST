import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/providers/AuthProvider';
import { useAppContext } from '@/providers/AppContextProvider';
import { getDashboardSummary } from '@/services/dashboard.service';

export function DashboardPage() {
  const { user, signOut } = useAuth();
  const { activeHousehold } = useAppContext();
  const [summary, setSummary] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const result = await getDashboardSummary();
        if (cancelled) return;
        setSummary(result.summary);
      } catch (error) {
        if (cancelled) return;
        setError(error instanceof Error ? error.message : 'Dashboard loading failed');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="app-shell">
      <header className="shell-header">
        <div>
          <p className="eyebrow">DOMYLI</p>
          <h1 className="title-lg">Dashboard</h1>
          <p className="muted">
            {activeHousehold
              ? `Foyer actif : ${activeHousehold.householdName} (${activeHousehold.role})`
              : 'Aucun foyer actif'}
          </p>
        </div>

        <button className="btn" onClick={() => void signOut()}>
          Se déconnecter
        </button>
      </header>

      <main className="shell-content">
        <div className="nav-cards">
          <Link className="nav-card" to="/inventory">Inventory</Link>
          <Link className="nav-card" to="/shopping">Shopping</Link>
        </div>

        <div className="panel">
          <div className="stack-sm">
            <p className="muted">Utilisateur connecté</p>
            <p>{user?.email ?? 'Email indisponible'}</p>
          </div>
        </div>

        <div className="panel">
          <div className="stack-sm">
            <p className="muted">Résumé dashboard RPC</p>
            {loading ? <p>Chargement…</p> : null}
            {error ? <div className="notice error">{error}</div> : null}
            {!loading && !error ? <pre className="json-block">{JSON.stringify(summary, null, 2)}</pre> : null}
          </div>
        </div>
      </main>
    </div>
  );
}
