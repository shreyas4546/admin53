export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  PROJECTS = 'PROJECTS',
  AI_STUDIO = 'AI_STUDIO',
  SETTINGS = 'SETTINGS',
  ANALYTICS = 'ANALYTICS',
  CALENDAR = 'CALENDAR'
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