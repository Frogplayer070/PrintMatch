import { useEffect } from 'react';
import { SwipeCard } from './SwipeCard';
import { useFeed } from './useFeed';
import { recordLike, recordDislike } from './store';
import './SwipeScreen.css';

export function SwipeScreen({ apiKey }) {
  const { queue, loading, error, loadMore, shift } = useFeed(apiKey);

  useEffect(() => {
    if (queue.length < 3) loadMore();
  }, [queue.length, loadMore]);

  function handleLike(item) {
    recordLike(item);
    shift();
  }

  function handleDislike(item) {
    recordDislike(item);
    shift();
  }

  const top = queue[0];
  const next = queue[1];

  return (
    <div className="swipe-screen">
      <div className="swipe-screen__deck">
        {next && (
          <SwipeCard key={next.id + '_bg'} item={next} onLike={handleLike} onDislike={handleDislike} isTop={false} />
        )}
        {top && (
          <SwipeCard key={top.id} item={top} onLike={handleLike} onDislike={handleDislike} isTop />
        )}
        {!top && !loading && (
          <div className="swipe-screen__empty">
            <span>🖨️</span>
            <p>No more prints right now</p>
            <button onClick={loadMore}>Load more</button>
          </div>
        )}
        {loading && !top && (
          <div className="swipe-screen__loading">
            <div className="swipe-screen__spinner" />
            <p>Finding prints…</p>
          </div>
        )}
      </div>

      {error && <p className="swipe-screen__error">Error: {error}</p>}

      <div className="swipe-screen__hint">
        <span>← swipe to skip</span>
        <span>swipe to like →</span>
      </div>
    </div>
  );
}
