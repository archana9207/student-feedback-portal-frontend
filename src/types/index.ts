export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
}

export interface Feedback {
  id: number;
  subject: string;
  category: 'Teaching' | 'Infrastructure' | 'Course' | 'Administration' | 'Other';
  message: string;
  rating: number;
  status: 'Pending' | 'Reviewed' | 'Resolved';
  created_at: string;
  updated_at: string;
  user: User | string;
}