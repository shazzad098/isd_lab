
export enum Page {
  Dashboard = 'Dashboard',
  Attendance = 'Attendance',
  Behavior = 'Behavior & Emotions',
  Reports = 'Reports & Analytics',
  Students = 'Students',
  Settings = 'Settings'
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  attendanceRate: number;
  lastActive: string;
  emotion: 'Focused' | 'Neutral' | 'Distracted' | 'Confused';
  attentionScore: number;
  status: 'Consistent' | 'Needs Attention';
}

export interface AttendanceRecord {
  date: string;
  present: number;
  absent: number;
  late: number;
}
