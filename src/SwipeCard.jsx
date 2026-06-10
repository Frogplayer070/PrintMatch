import { useRef, useState } from 'react';
import './SwipeCard.css';

const SWIPE_THRESHOLD = 80;

export function SwipeCard({ item, onLike, onDislike, isTop }) {
  const cardRef = useRef(null);
  const startX = useRef(null);
  const startY = useRef(null);
  const [dx, setDx] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!isTop) {
    return (
      <div className="swipe-card swipe-card--stack" aria-hidden>
        {item.image && !imgError ? (
          <img src={item.image} alt="" onError={() => setImgError(true)} />
        ) : (
          <div className="swipe-card__no-img">🖨️</div>
        )}
      </div>
    );
  }

  function onPointerDown(e) {
    startX.current = e.clientX;
    startY.current = e.clientY;
    cardRef.current?.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e) {
    if (startX.current === null) return;
    const delta = e.clientX - startX.current;
    setDx(delta);
  }

  function onPointerUp() {
    if (startX.current === null) return;
    startX.current = null;

    if (dx > SWIPE_THRESHOLD) {
      fly('right');
    } else if (dx < -SWIPE_THRESHOLD) {
      fly('left');
    } else {
      setDx(0);
    }
  }

  function fly(dir) {
    setAnimating(true);
    setDx(dir === 'right' ? 600 : -600);
    setTimeout(() => {
      setDx(0);
      setAnimating(false);
      if (dir === 'right') onLike(item);
      else onDislike(item);
    }, 300);
  }

  const rotate = dx * 0.08;
  const opacity = Math.max(0, 1 - Math.abs(dx) / 400);
  const likeOpacity = Math.min(1, dx / 60);
  const dislikeOpacity = Math.min(1, -dx / 60);

  return (
    <div
      ref={cardRef}
      className={`swipe-card swipe-card--top ${animating ? 'swipe-card--animating' : ''}`}
      style={{
        transform: `translateX(${dx}px) rotate(${rotate}deg)`,
        transition: animating ? 'transform 0.3s ease, opacity 0.3s ease' : 'none',
        opacity: animating ? 0 : 1,
        touchAction: 'none',
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <div className="swipe-card__like-badge" style={{ opacity: likeOpacity }}>LIKE</div>
      <div className="swipe-card__dislike-badge" style={{ opacity: dislikeOpacity }}>NOPE</div>

      {item.image && !imgError ? (
        <img
          src={item.image}
          alt={item.name}
          className="swipe-card__image"
          draggable={false}
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="swipe-card__no-img">🖨️</div>
      )}

      <div className="swipe-card__info">
        <h2>{item.name}</h2>
        <p className="swipe-card__creator">by {item.creator}</p>
        {item.tags.length > 0 && (
          <div className="swipe-card__tags">
            {item.tags.slice(0, 5).map(tag => (
              <span key={tag} className="swipe-card__tag">{tag}</span>
            ))}
          </div>
        )}
        {item.description && (
          <p className="swipe-card__desc">
            {item.description.replace(/<[^>]+>/g, '').slice(0, 120)}
            {item.description.length > 120 ? '…' : ''}
          </p>
        )}
      </div>

      <div className="swipe-card__actions">
        <button className="swipe-card__btn swipe-card__btn--dislike" onClick={() => fly('left')}>✕</button>
        <button className="swipe-card__btn swipe-card__btn--like" onClick={() => fly('right')}>♥</button>
      </div>
    </div>
  );
}
