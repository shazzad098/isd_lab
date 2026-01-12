
import { Student, AttendanceRecord } from './types';

export const MOCK_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'Eleanor Vance',
    avatar: 'https://picsum.photos/seed/eleanor/100/100',
    attendanceRate: 98,
    lastActive: '10 mins ago',
    emotion: 'Focused',
    attentionScore: 92,
    status: 'Consistent'
  },
  {
    id: '2',
    name: 'Julian Thorne',
    avatar: 'https://picsum.photos/seed/julian/100/100',
    attendanceRate: 85,
    lastActive: '5 mins ago',
    emotion: 'Neutral',
    attentionScore: 78,
    status: 'Consistent'
  },
  {
    id: '3',
    name: 'Amara Okafor',
    avatar: 'https://picsum.photos/seed/amara/100/100',
    attendanceRate: 72,
    lastActive: 'Active now',
    emotion: 'Distracted',
    attentionScore: 45,
    status: 'Needs Attention'
  },
  {
    id: '4',
    name: 'Silas Vane',
    avatar: 'https://picsum.photos/seed/silas/100/100',
    attendanceRate: 94,
    lastActive: 'Active now',
    emotion: 'Focused',
    attentionScore: 88,
    status: 'Consistent'
  },
  {
    id: '5',
    name: 'Isolde Grey',
    avatar: 'https://picsum.photos/seed/isolde/100/100',
    attendanceRate: 61,
    lastActive: '2 days ago',
    emotion: 'Confused',
    attentionScore: 30,
    status: 'Needs Attention'
  }
];

export const ATTENDANCE_TREND: AttendanceRecord[] = [
  { date: 'Mon', present: 42, absent: 2, late: 1 },
  { date: 'Tue', present: 40, absent: 4, late: 1 },
  { date: 'Wed', present: 45, absent: 0, late: 0 },
  { date: 'Thu', present: 38, absent: 5, late: 2 },
  { date: 'Fri', present: 41, absent: 3, late: 1 },
];

export const EMOTION_DISTRIBUTION = [
  { name: 'Focused', value: 45, color: '#4D7C7A' },
  { name: 'Neutral', value: 30, color: '#5B7052' },
  { name: 'Distracted', value: 15, color: '#E5A443' },
  { name: 'Confused', value: 10, color: '#D1CEC6' },
];
