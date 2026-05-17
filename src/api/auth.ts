import api from './client';
import type { User } from '../types';
import { setTokens, removeTokens } from '../utils/token';

const getRefreshToken = (): string | null => localStorage.getItem('refreshToken');

type RegisterResponse = {
  access: string;
  refresh: string;
  user: User;
};

type LoginResponse = {
  access: string;
  refresh: string;
};

export const register = async (data: {
  username: string;
  email: string;
  password: string;
  password2: string;
}): Promise<User> => {
  const res = await api.post<RegisterResponse>('/auth/register/', data);
  setTokens(res.data.access, res.data.refresh);
  return res.data.user;
};

export const login = async (username: string, password: string): Promise<void> => {
  const res = await api.post<LoginResponse>('/auth/login/', { username, password });
  setTokens(res.data.access, res.data.refresh);
};

export const logout = async (): Promise<void> => {
  const refresh = getRefreshToken();
  if (refresh) {
    try {
      await api.post('/auth/logout/', { refresh });
    } catch {
      // Proceed even if blacklist fails
    }
  }
  removeTokens();
};

export const getProfile = async (): Promise<User> => {
  const res = await api.get<User>('/auth/profile/');
  return res.data;
};

export const updateProfile = async (data: Partial<User>): Promise<User> => {
  const res = await api.patch<User>('/auth/profile/', data);
  return res.data;
};

