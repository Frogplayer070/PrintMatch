import { useState } from 'react';
import { validateApiKey } from './api';
import './SetupScreen.css';

export function SetupScreen({ onDone }) {
  const [key, setKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = key.trim();
    if (!trimmed) return;
    setLoading(true);
    setError('');
    try {
      const valid = await validateApiKey(trimmed);
      if (valid) {
        onDone(trimmed);
      } else {
        setError('Invalid API key — please check and try again.');
      }
    } catch {
      setError('Could not reach Thingiverse. Check your connection.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="setup-screen">
      <div className="setup-card">
        <div className="setup-logo">🖨️</div>
        <h1>PrintMatch</h1>
        <p className="setup-sub">Swipe through free 3D prints and build your collection.</p>

        <div className="setup-instructions">
          <p><strong>Get your free Thingiverse API key:</strong></p>
          <ol>
            <li>Go to <a href="https://www.thingiverse.com/apps/create" target="_blank" rel="noreferrer">thingiverse.com/apps/create</a></li>
            <li>Log in or create a free account</li>
            <li>Create a new app (any name works)</li>
            <li>Copy your <strong>App Token</strong> and paste it below</li>
          </ol>
        </div>

        <form onSubmit={handleSubmit} className="setup-form">
          <input
            type="text"
            placeholder="Paste your Thingiverse token here"
            value={key}
            onChange={e => setKey(e.target.value)}
            className="setup-input"
            autoComplete="off"
            spellCheck={false}
          />
          {error && <p className="setup-error">{error}</p>}
          <button type="submit" className="setup-btn" disabled={loading || !key.trim()}>
            {loading ? 'Checking…' : 'Start Swiping'}
          </button>
        </form>
      </div>
    </div>
  );
}
