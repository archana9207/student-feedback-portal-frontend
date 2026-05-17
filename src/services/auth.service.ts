import axios from 'axios';

declare global {
  interface ImportMetaEnv {
    readonly VITE_API_URL?: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const authApi = {
  login: async (username: string, password: string) => {
    const res = await axios.post(`${BASE_URL}/auth/login/`, { username, password });
    return res.data;
  },

  register: async (username: string, email: string, password: string, password2: string) => {
    const res = await axios.post(`${BASE_URL}/auth/register/`, { username, email, password, password2 });
    return res.data;
  },

  refreshToken: async (refresh: string) => {
    const res = await axios.post(`${BASE_URL}/auth/token/refresh/`, { refresh });
    return res.data;
  },
};