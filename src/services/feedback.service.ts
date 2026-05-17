import axios from 'axios';
import { Feedback, FeedbackFormData } from '../types';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const getAuthHeaders = () => {
  const tokens = localStorage.getItem('tokens');
  if (!tokens) return {};
  const { access } = JSON.parse(tokens);
  return { Authorization: `Bearer ${access}` };
};

// Named exports — used by EditFeedback, Dashboard, etc.
export async function getFeedbacks(): Promise<Feedback[]> {
  const res = await axios.get(`${BASE_URL}/feedback/`, {
    headers: getAuthHeaders(),
  });
  return Array.isArray(res.data) ? res.data : res.data.results || [];
}

export async function getFeedback(id: number): Promise<Feedback> {
  const res = await axios.get(`${BASE_URL}/feedback/${id}/`, {
    headers: getAuthHeaders(),
  });
  return res.data;
}

export async function createFeedback(data: FeedbackFormData): Promise<Feedback> {
  const res = await axios.post(`${BASE_URL}/feedback/`, data, {
    headers: getAuthHeaders(),
  });
  return res.data;
}

export async function updateFeedback(id: number, data: Partial<Feedback>): Promise<Feedback> {
  const res = await axios.patch(`${BASE_URL}/feedback/${id}/`, data, {
    headers: getAuthHeaders(),
  });
  return res.data;
}

export async function deleteFeedback(id: number): Promise<void> {
  await axios.delete(`${BASE_URL}/feedback/${id}/`, {
    headers: getAuthHeaders(),
  });
}

// Object-style export kept for backward compatibility
export const feedbackApi = {
  list: getFeedbacks,
  get: getFeedback,
  create: createFeedback,
  update: updateFeedback,
  delete: deleteFeedback,
};