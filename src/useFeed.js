import { useState, useCallback, useRef } from 'react';
import { fetchPopular, fetchByTag, fetchNewest } from './api';
import { getTagWeights, getSeen, scoreItem } from './store';

const BATCH = 10;

export function useFeed(apiKey) {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const pageRef = useRef(1);
  const fetchingRef = useRef(false);

  const dedupe = useCallback((items) => {
    const seen = getSeen();
    return items.filter(item => !seen[item.id]);
  }, []);

  const loadMore = useCallback(async () => {
    if (fetchingRef.current || !apiKey) return;
    fetchingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const weights = getTagWeights();
      const topTags = Object.entries(weights)
        .filter(([, w]) => w > 0)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 3)
        .map(([tag]) => tag);

      const fetches = [];

      if (topTags.length > 0) {
        // 60% recommended by top liked tags
        const tag = topTags[Math.floor(Math.random() * topTags.length)];
        fetches.push(fetchByTag(apiKey, tag, pageRef.current));
      }

      // Always include some new/popular items
      fetches.push(fetchPopular(apiKey, pageRef.current));
      fetches.push(fetchNewest(apiKey, pageRef.current));

      const results = await Promise.allSettled(fetches);
      const allItems = results
        .filter(r => r.status === 'fulfilled')
        .flatMap(r => r.value);

      const fresh = dedupe(allItems);
      // Sort by recommendation score, shuffle top-scored ones for variety
      const scored = fresh.map(item => ({ item, score: scoreItem(item) }));
      scored.sort((a, b) => b.score - a.score);

      // Interleave: every 3rd card is from lower-scored (discovery)
      const topHalf = scored.slice(0, Math.ceil(scored.length * 0.7)).map(s => s.item);
      const discover = scored.slice(Math.ceil(scored.length * 0.7)).map(s => s.item);
      const mixed = [];
      let di = 0;
      for (let i = 0; i < topHalf.length; i++) {
        mixed.push(topHalf[i]);
        if ((i + 1) % 3 === 0 && di < discover.length) {
          mixed.push(discover[di++]);
        }
      }

      setQueue(q => {
        const existingIds = new Set(q.map(i => i.id));
        return [...q, ...mixed.filter(i => !existingIds.has(i.id)).slice(0, BATCH)];
      });
      pageRef.current += 1;
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
      fetchingRef.current = false;
    }
  }, [apiKey, dedupe]);

  const shift = useCallback(() => {
    setQueue(q => q.slice(1));
  }, []);

  return { queue, loading, error, loadMore, shift };
}
