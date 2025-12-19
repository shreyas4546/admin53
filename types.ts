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
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  time: string;
  avatar: string;
}

export interface StatMetric {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
}