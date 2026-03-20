import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/providers/AuthProvider';
import { useAppContext } from '@/providers/AppContextProvider';
import { bootstrapActiveHouseholdContext } from '@/services/bootstrap.service';

export function BootstrapPage() {
  const navigate = useNavigate();
  const { authLoading, isAuthenticated } = useAuth();
  const { setActiveHousehold } = useAppContext();

  useEffect(() => {
    if (authLoading) return;

    if (!isAuthenticated) {
      navigate('/auth', { replace: true });
      return;
    }

    let cancelled = false;

    async function run() {
      try {
        const activeHousehold = await bootstrapActiveHouseholdContext();
        if (cancelled) return;
        setActiveHousehold(activeHousehold);

        if (!activeHousehold) {
          navigate('/household/create', { replace: true });
          return;
        }

        navigate('/profiles', { replace: true });
      } catch (error) {
        console.error('Bootstrap failed', error);
        if (cancelled) return;
        setActiveHousehold(null);
        navigate('/household/create', { replace: true });
      }
    }

    void run();

    return () => {
      cancelled = true;
    };
  }, [authLoading, isAuthenticated, navigate, setActiveHousehold]);

  return (
    <div className="screen-center">
      <div className="panel">
        <div className="stack-sm">
          <p className="eyebrow">DOMYLI</p>
          <h1 className="title-lg">Initialisation</h1>
          <p className="muted">Chargement du contexte utilisateur et du foyer actif…</p>
        </div>
      </div>
    </div>
  );
}
