import axios from 'axios';
import api from './api';
import type { User } from '../types';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export interface LoginResponse {
  user: User;
  tokens: { access: string; refresh: string };
}

export interface RegisterResponse {
  user: User;
  tokens: { access: string; refresh: string };
}

export const authApi = {
  /**
   * POST /api/auth/login/
   * Returns: { user, tokens: { access, refresh } }
   */
  login: async (username: string, password: string): Promise<LoginResponse> => {
    const res = await axios.post(`${BASE_URL}/auth/login/`, { username, password });
    return res.data;
  },

  /**
   * POST /api/auth/register/
   * Returns: { user, tokens: { access, refresh } }
   */
  register: async (
    username: string,
    email: string,
    password: string,
    password2: string
  ): Promise<RegisterResponse> => {
    const res = await axios.post(`${BASE_URL}/auth/register/`, {
      username,
      email,
      password,
      password2,
    });
    return res.data;
  },

  /**
   * POST /api/auth/refresh/
   * Returns: { access, refresh? }
   */
  refreshToken: async (refresh: string): Promise<{ access: string; refresh?: string }> => {
    const res = await axios.post(`${BASE_URL}/auth/refresh/`, { refresh });
    return res.data;
  },

  /**
   * GET /api/auth/profile/  (authenticated)
   */
  getProfile: async (): Promise<User> => {
    const res = await api.get('/auth/profile/');
    return res.data;
  },

  /**
   * PATCH /api/auth/profile/  (authenticated)
   */
  updateProfile: async (data: Partial<User>): Promise<User> => {
    const res = await api.patch('/auth/profile/', data);
    return res.data;
  },
};