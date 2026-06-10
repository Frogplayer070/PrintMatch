import { useState } from 'react';
import { getApiKey, setApiKey } from './store';
import { SetupScreen } from './SetupScreen';
import { SwipeScreen } from './SwipeScreen';
import { LikesScreen } from './LikesScreen';
import './App.css';

export default function App() {
  const [apiKey, setKey] = useState(() => getApiKey());
  const [tab, setTab] = useState('swipe');

  function handleSetupDone(key) {
    setApiKey(key);
    setKey(key);
  }

  if (!apiKey) {
    return <SetupScreen onDone={handleSetupDone} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <span className="app-logo">🖨️</span>
        <span className="app-title">PrintMatch</span>
      </header>

      <main className="app-main">
        {tab === 'swipe' ? <SwipeScreen apiKey={apiKey} /> : <LikesScreen />}
      </main>

      <nav className="app-nav">
        <button
          className={`app-nav__btn ${tab === 'swipe' ? 'app-nav__btn--active' : ''}`}
          onClick={() => setTab('swipe')}
        >
          <span>⚡</span>
          <span>Discover</span>
        </button>
        <button
          className={`app-nav__btn ${tab === 'likes' ? 'app-nav__btn--active' : ''}`}
          onClick={() => setTab('likes')}
        >
          <span>💙</span>
          <span>Saved</span>
        </button>
      </nav>
    </div>
  );
}
