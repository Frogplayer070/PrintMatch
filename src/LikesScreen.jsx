import { useState } from 'react';
import { getLiked, removeLike } from './store';
import './LikesScreen.css';

export function LikesScreen() {
  const [liked, setLiked] = useState(() => getLiked());

  function handleRemove(id) {
    removeLike(id);
    setLiked(getLiked());
  }

  if (liked.length === 0) {
    return (
      <div className="likes-empty">
        <span>💙</span>
        <p>No saved prints yet</p>
        <p className="likes-empty__sub">Swipe right on things you want to print!</p>
      </div>
    );
  }

  return (
    <div className="likes-screen">
      <div className="likes-grid">
        {liked.map(item => (
          <div key={item.id} className="likes-card">
            {item.image ? (
              <img src={item.image} alt={item.name} className="likes-card__img" />
            ) : (
              <div className="likes-card__no-img">🖨️</div>
            )}
            <div className="likes-card__info">
              <h3>{item.name}</h3>
              <p>by {item.creator}</p>
              {item.tags.length > 0 && (
                <div className="likes-card__tags">
                  {item.tags.slice(0, 3).map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              )}
            </div>
            <div className="likes-card__actions">
              <a href={item.url} target="_blank" rel="noreferrer" className="likes-card__print-btn">
                Go Print
              </a>
              <button
                className="likes-card__remove-btn"
                onClick={() => handleRemove(item.id)}
                title="Remove"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
