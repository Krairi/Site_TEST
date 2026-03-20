import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createHousehold } from '@/services/household.service';

export function HouseholdCreatePage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const result = await createHousehold({ name });
      if (!result.household_id) {
        throw new Error('Household ID missing after creation');
      }
      navigate('/bootstrap', { replace: true });
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Household creation failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="screen-center">
      <div className="panel auth-panel">
        <div className="stack-md">
          <div>
            <p className="eyebrow">DOMYLI</p>
            <h1 className="title-xl">Créer un foyer</h1>
            <p className="muted">Première étape d’initialisation du système du foyer.</p>
          </div>

          <form onSubmit={handleSubmit} className="stack-sm">
            <label className="field">
              <span>Nom du foyer</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Famille Krairi"
                minLength={2}
                maxLength={120}
                required
              />
            </label>

            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? 'Création...' : 'Créer le foyer'}
            </button>
          </form>

          {error ? <div className="notice error">{error}</div> : null}
        </div>
      </div>
    </div>
  );
}
