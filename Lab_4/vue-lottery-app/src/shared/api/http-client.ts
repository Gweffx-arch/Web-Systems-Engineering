import { API_URL } from '@/shared/config';

export async function http<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('session:token');
  const headers = new Headers(options.headers);

  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  let response = await fetch(`${API_URL}${endpoint}`, { ...options, headers });

  if (response.status === 401 && localStorage.getItem('session:refreshToken')) {
    const refreshRes = await fetch(`${API_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        refreshToken: localStorage.getItem('session:refreshToken'),
        expiresInMins: 30,
      }),
    });

    if (refreshRes.ok) {
      const tokens = await refreshRes.json();
      localStorage.setItem('session:token', tokens.accessToken);
      localStorage.setItem('session:refreshToken', tokens.refreshToken);
      headers.set('Authorization', `Bearer ${tokens.accessToken}`);
      response = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
    }
  }

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.message || `HTTP Error ${response.status}`);
  }

  return response.json() as Promise<T>;
}
