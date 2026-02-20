import { useEffect, useState } from 'react';
import { api } from './api/client';

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/health')
      .then((res) => setHealth(res.data))
      .catch((err) => {
        console.error(err);
        setError(err.message || 'Erreur lors de l’appel à /health');
      });
  }, []);

  return (
    <div style={{ fontFamily: 'system-ui', padding: 16 }}>
      <h1>SecureTask — Frontend</h1>
      <h2>Test API /health</h2>

      {error && (
        <p style={{ color: 'crimson' }}>
          Erreur: {error}
        </p>
      )}

      <pre style={{ background: '#f6f8fa', padding: 12, borderRadius: 8 }}>
        {health ? JSON.stringify(health, null, 2) : 'Chargement...'}
      </pre>

      <p style={{ marginTop: 12 }}>
        Test
      </p>
    </div>
  );
}

export default App;