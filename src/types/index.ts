export interface User {
  id: number;
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export type FeedbackCategory =
  | 'academic'
  | 'facilities'
  | 'administration'
  | 'extracurricular'
  | 'other';

export type FeedbackStatus = 'pending' | 'reviewed' | 'resolved';

export interface Feedback {
  id: number;
  subject: string;
  category: FeedbackCategory;
  message: string;
  rating: number;
  status: FeedbackStatus;
  created_at: string;
  updated_at: string;
  user?: number;
}

export interface FeedbackFormData {
  subject: string;
  category: FeedbackCategory;
  message: string;
  rating: number;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}