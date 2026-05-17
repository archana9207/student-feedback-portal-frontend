// Single source of truth for token storage keys.
// All services and interceptors must use these helpers.

const TOKENS_KEY = 'tokens'; // stored as JSON: { access, refresh }

export const getAccessToken = (): string | null => {
  try {
    const raw = localStorage.getItem(TOKENS_KEY);
    if (!raw) return null;
    return JSON.parse(raw).access ?? null;
  } catch {
    return null;
  }
};

export const getRefreshToken = (): string | null => {
  try {
    const raw = localStorage.getItem(TOKENS_KEY);
    if (!raw) return null;
    return JSON.parse(raw).refresh ?? null;
  } catch {
    return null;
  }
};

export const setTokens = (access: string, refresh: string): void => {
  localStorage.setItem(TOKENS_KEY, JSON.stringify({ access, refresh }));
};

export const removeTokens = (): void => {
  localStorage.removeItem(TOKENS_KEY);
  localStorage.removeItem('user');
};