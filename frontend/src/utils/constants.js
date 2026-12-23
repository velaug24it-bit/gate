const rawApiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').trim().replace(/\/+$/, '');
export const API_URL = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl}/api`;
export const APP_NAME = 'GATEPrep';

export const ROLES = {
  STUDENT: 'student',
  FACULTY: 'faculty',
  ADMIN: 'admin',
};

export const QUESTION_TYPES = {
  MCQ: 'MCQ',
  MSQ: 'MSQ',
  NAT: 'NAT',
};

export const TEST_TYPES = {
  PRACTICE: 'practice',
  TOPIC: 'topic',
  SUBJECT: 'subject',
  LEVEL: 'level',
  MOCK: 'mock',
  GATE_SIMULATION: 'gate_simulation',
};

export const DIFFICULTY_LEVELS = ['easy', 'medium', 'hard'];

export const PALETTE_STATUS = {
  UNVISITED: 'unvisited',
  ANSWERED: 'answered',
  NOT_ANSWERED: 'not_answered',
  MARKED: 'marked',
  ANSWERED_MARKED: 'answered_marked',
};

export const SUBJECT_ICONS = {
  'Engineering Mathematics': 'Calculator',
  'Discrete Mathematics': 'Sigma',
  'Programming & Data Structures': 'Code',
  'Algorithms': 'GitBranch',
  'Computer Organization': 'Cpu',
  'Operating Systems': 'Monitor',
  'Database Management Systems': 'Database',
  'Computer Networks': 'Network',
  'Theory of Computation': 'Infinity',
  'Compiler Design': 'FileCode',
  'Digital Logic': 'CircuitBoard',
  'General Aptitude': 'Brain',
};

export const SUBJECT_COLORS = {
  'Engineering Mathematics': '#6366f1',
  'Discrete Mathematics': '#8b5cf6',
  'Programming & Data Structures': '#06b6d4',
  'Algorithms': '#10b981',
  'Computer Organization': '#f59e0b',
  'Operating Systems': '#ef4444',
  'Database Management Systems': '#3b82f6',
  'Computer Networks': '#ec4899',
  'Theory of Computation': '#14b8a6',
  'Compiler Design': '#f97316',
  'Digital Logic': '#84cc16',
  'General Aptitude': '#a855f7',
};
