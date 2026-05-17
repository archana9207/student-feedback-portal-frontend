import api from './api';
import type { Feedback, FeedbackFormData } from '../types';

// Named exports — used by Dashboard, EditFeedback, FeedbackDetailPage, etc.

export async function getFeedbacks(): Promise<Feedback[]> {
  const res = await api.get('/feedback/');
  return Array.isArray(res.data) ? res.data : res.data.results ?? [];
}

export async function getFeedback(id: number): Promise<Feedback> {
  const res = await api.get(`/feedback/${id}/`);
  return res.data;
}

export async function createFeedback(data: FeedbackFormData): Promise<Feedback> {
  const res = await api.post('/feedback/', data);
  return res.data;
}

export async function updateFeedback(id: number, data: Partial<Feedback>): Promise<Feedback> {
  const res = await api.patch(`/feedback/${id}/`, data);
  return res.data;
}

export async function deleteFeedback(id: number): Promise<void> {
  await api.delete(`/feedback/${id}/`);
}

// Object-style export kept for backward compatibility with Dashboard
export const feedbackApi = {
  list: getFeedbacks,
  get: getFeedback,
  create: createFeedback,
  update: updateFeedback,
  delete: deleteFeedback,
};