import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export function AuthPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithOtp({ email });
      if (error) throw error;
      setMessage('Lien de connexion envoyé. Vérifie ta boîte mail.');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="screen-center">
      <div className="panel auth-panel">
        <div className="stack-md">
          <div>
            <p className="eyebrow">DOMYLI</p>
            <h1 className="title-xl">Connexion</h1>
            <p className="muted">Authentification Supabase sécurisée.</p>
          </div>

          <form onSubmit={handleSubmit} className="stack-sm">
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ad@domyli.com"
              />
            </label>

            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Envoi...' : 'Recevoir un lien de connexion'}
            </button>
          </form>

          {message ? <div className="notice success">{message}</div> : null}
          {error ? <div className="notice error">{error}</div> : null}
        </div>
      </div>
    </div>
  );
}
