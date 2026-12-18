const TOKEN_KEY = 'demo_portal_token';

function resolveApiBase() {
  let raw = (import.meta.env.VITE_API_URL || '').trim();
  if (raw && !/^https?:\/\//i.test(raw)) {
    raw = `https://${raw}`;
  }
  if ((!raw || raw.includes('vercel.app')) && typeof window !== 'undefined' && window.location.hostname.endsWith('vercel.app')) {
    return 'https://bmslms.onrender.com';
  }
  return raw.replace(/\/$/, '');
}

const API_BASE = resolveApiBase();

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export function warmUpServer() {
  if (!API_BASE) return;
  fetch(`${API_BASE}/api/health`, { method: 'GET' }).catch(() => {});
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;
  const maxAttempts = 4;
  let lastNetworkErr = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(url, {
        ...options,
        headers,
      });

      // Retry automatically when Render free-tier is waking up (502/503/504)
      if ([502, 503, 504].includes(res.status) && attempt < maxAttempts) {
        await sleep(2500 * attempt);
        continue;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(data.error || `Request failed (${res.status})`);
        err.status = res.status;
        throw err;
      }
      return data;
    } catch (err) {
      // Network error (e.g. "Load failed" / "Failed to fetch" during server cold start)
      if (err.status !== undefined) throw err;
      lastNetworkErr = err;
      if (attempt < maxAttempts) {
        await sleep(2500 * attempt);
        continue;
      }
    }
  }

  throw new Error(
    lastNetworkErr?.message === 'Load failed' || lastNetworkErr?.message === 'Failed to fetch'
      ? 'Server is waking up — please click again in a few seconds.'
      : lastNetworkErr?.message || 'Unable to reach server'
  );
}
