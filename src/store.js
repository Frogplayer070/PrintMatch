// Persistent state via localStorage

const KEYS = {
  apiKey: 'pm_api_key',
  liked: 'pm_liked',
  disliked: 'pm_disliked',
  seen: 'pm_seen',
  tagWeights: 'pm_tag_weights',
};

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v !== null ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getApiKey() { return load(KEYS.apiKey, ''); }
export function setApiKey(key) { save(KEYS.apiKey, key); }

export function getLiked() { return load(KEYS.liked, []); }
export function getDisliked() { return load(KEYS.disliked, []); }
export function getSeen() { return load(KEYS.seen, {}); }
export function getTagWeights() { return load(KEYS.tagWeights, {}); }

export function recordLike(item) {
  const liked = getLiked();
  if (!liked.find(l => l.id === item.id)) {
    liked.unshift(item);
    save(KEYS.liked, liked);
  }
  recordSeen(item.id);
  updateTagWeights(item.tags, 2);
}

export function recordDislike(item) {
  const disliked = getDisliked();
  disliked.push(item.id);
  save(KEYS.disliked, disliked);
  recordSeen(item.id);
  updateTagWeights(item.tags, -1);
}

export function removeLike(itemId) {
  const liked = getLiked().filter(l => l.id !== itemId);
  save(KEYS.liked, liked);
}

function recordSeen(id) {
  const seen = getSeen();
  seen[id] = true;
  save(KEYS.seen, seen);
}

function updateTagWeights(tags = [], delta) {
  const weights = getTagWeights();
  for (const tag of tags) {
    weights[tag] = (weights[tag] || 0) + delta;
  }
  save(KEYS.tagWeights, weights);
}

export function scoreItem(item) {
  const weights = getTagWeights();
  return (item.tags || []).reduce((sum, tag) => sum + (weights[tag] || 0), 0);
}
