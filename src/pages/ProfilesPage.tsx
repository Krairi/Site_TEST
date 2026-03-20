import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/providers/AuthProvider';
import { useAppContext } from '@/providers/AppContextProvider';
import { useProfileOnboarding } from '@/hooks/useProfileOnboarding';

export function ProfilesPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { activeHousehold } = useAppContext();
  const { loading, error, success, submit } = useProfileOnboarding();

  const [displayName, setDisplayName] = useState('');
  const [ageYears, setAgeYears] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [pregnancy, setPregnancy] = useState(false);
  const [diabetes, setDiabetes] = useState(false);
  const [halal, setHalal] = useState(false);
  const [noPork, setNoPork] = useState(false);

  useEffect(() => {
    if (!activeHousehold) {
      navigate('/bootstrap', { replace: true });
    }
  }, [activeHousehold, navigate]);

  useEffect(() => {
    if (success) {
      navigate('/dashboard', { replace: true });
    }
  }, [success, navigate]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    await submit({
      profileId: null,
      displayName,
      memberUserId: user?.id ?? null,
      ageYears: ageYears ? Number(ageYears) : null,
      weightKg: weightKg ? Number(weightKg) : null,
      heightCm: heightCm ? Number(heightCm) : null,
      pregnancy,
      diabetes,
      halal,
      noPork,
      allergies: [],
      preferences: {},
    });
  }

  return (
    <div className="screen-center">
      <div className="panel auth-panel">
        <div className="stack-md">
          <div>
            <p className="eyebrow">DOMYLI</p>
            <h1 className="title-xl">Profil principal</h1>
            <p className="muted">
              Foyer actif : {activeHousehold?.householdName ?? 'indisponible'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="stack-sm">
            <label className="field">
              <span>Nom affiché</span>
              <input
                type="text"
                required
                minLength={2}
                maxLength={120}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Jaoid"
              />
            </label>

            <label className="field">
              <span>Âge</span>
              <input type="number" value={ageYears} onChange={(e) => setAgeYears(e.target.value)} min={0} />
            </label>

            <label className="field">
              <span>Taille (cm)</span>
              <input type="number" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} min={0} />
            </label>

            <label className="field">
              <span>Poids (kg)</span>
              <input type="number" step="0.1" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} min={0} />
            </label>

            <label className="checkbox-row">
              <input type="checkbox" checked={pregnancy} onChange={(e) => setPregnancy(e.target.checked)} />
              <span>Grossesse</span>
            </label>

            <label className="checkbox-row">
              <input type="checkbox" checked={diabetes} onChange={(e) => setDiabetes(e.target.checked)} />
              <span>Diabète</span>
            </label>

            <label className="checkbox-row">
              <input type="checkbox" checked={halal} onChange={(e) => setHalal(e.target.checked)} />
              <span>Alimentation halal</span>
            </label>

            <label className="checkbox-row">
              <input type="checkbox" checked={noPork} onChange={(e) => setNoPork(e.target.checked)} />
              <span>Sans porc</span>
            </label>

            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Enregistrement...' : 'Créer mon profil'}
            </button>
          </form>

          {error ? <div className="notice error">{error}</div> : null}
        </div>
      </div>
    </div>
  );
}
