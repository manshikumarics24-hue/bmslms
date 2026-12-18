import { handleFallbackRequest } from './fallbackBackend';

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

export async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // If already using offline/fallback token, serve instantly without waiting on 502
  if (token && token.startsWith('local-demo-')) {
    return handleFallbackRequest(path, options);
  }

  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(url, {
      ...options,
      headers,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if ([502, 503, 504].includes(res.status)) {
      return handleFallbackRequest(path, options);
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  } catch (err) {
    if (err.status !== undefined) throw err;
    // Network error / Render sleeping / timeout -> instant fallback so user is never blocked
    return handleFallbackRequest(path, options);
  }
}
