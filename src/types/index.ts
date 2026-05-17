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

// Must match backend CATEGORY_CHOICES exactly
export type FeedbackCategory =
  | 'academic'
  | 'facilities'
  | 'administration'
  | 'extracurricular'
  | 'other';

// Must match backend STATUS_CHOICES exactly (lowercase)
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
  user?: number | string;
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