// Thingiverse API wrapper
const BASE = 'https://api.thingiverse.com';

async function get(path, apiKey) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

function normalizeItem(t) {
  return {
    id: String(t.id),
    name: t.name,
    description: t.description || '',
    image: t.thumbnail || t.preview_image || '',
    url: t.public_url || `https://www.thingiverse.com/thing:${t.id}`,
    creator: t.creator?.name || 'Unknown',
    tags: (t.tags || []).map(tag => (typeof tag === 'string' ? tag : tag.name).toLowerCase()),
    likes: t.like_count || 0,
    source: 'thingiverse',
  };
}

// Fetch popular items (for new/discovery feed)
export async function fetchPopular(apiKey, page = 1) {
  const data = await get(`/search/?type=things&sort=popular&per_page=20&page=${page}`, apiKey);
  return (data.hits || []).map(normalizeItem);
}

// Fetch items by tag for recommendations
export async function fetchByTag(apiKey, tag, page = 1) {
  const data = await get(`/search/${encodeURIComponent(tag)}?type=things&sort=popular&per_page=20&page=${page}`, apiKey);
  return (data.hits || []).map(normalizeItem);
}

// Fetch newest items
export async function fetchNewest(apiKey, page = 1) {
  const data = await get(`/search/?type=things&sort=newest&per_page=20&page=${page}`, apiKey);
  return (data.hits || []).map(normalizeItem);
}

// Validate an API key by making a minimal request
export async function validateApiKey(apiKey) {
  const res = await fetch(`${BASE}/search/?type=things&per_page=1`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  return res.ok;
}
