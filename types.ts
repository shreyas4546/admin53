
export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  PROJECTS = 'PROJECTS',
  AI_STUDIO = 'AI_STUDIO',
  SETTINGS = 'SETTINGS',
  ANALYTICS = 'ANALYTICS',
  CALENDAR = 'CALENDAR'
}

export type UserRole = 'ADMIN' | 'OPERATOR' | 'EDITOR';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  phone?: string;
  location?: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  status: 'In Progress' | 'Completed' | 'Pending';
  dueDate: string;
  budget: number;
  category: 'Wedding' | 'Pre-Wedding' | 'Portrait' | 'Event' | 'Corporate';
  thumbnail?: string;
}

export interface StatMetric {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
}
