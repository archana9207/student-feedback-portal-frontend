import { useEffect, useState } from 'react';
import { authApi } from '../services/auth.service';
import type { User } from '../types';
import { getAccessToken, removeTokens } from '../utils/token';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      setLoading(false);
      return;
    }
    authApi.getProfile()
      .then(setUser)
      .catch(() => removeTokens())
      .finally(() => setLoading(false));
  }, []);

  const logout = () => {
    removeTokens();
    setUser(null);
    window.location.href = '/login';
  };

  return { user, loading, logout };
};