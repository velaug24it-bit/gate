import api from './api';

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/password', data),
};

export const subjectService = {
  getAll: () => api.get('/subjects'),
  getById: (id) => api.get(`/subjects/${id}`),
  create: (data) => api.post('/subjects', data),
  update: (id, data) => api.put(`/subjects/${id}`, data),
  delete: (id) => api.delete(`/subjects/${id}`),
};

export const topicService = {
  getAll: (subjectId) => api.get(`/topics${subjectId ? `?subject=${subjectId}` : ''}`),
  getById: (id) => api.get(`/topics/${id}`),
  create: (data) => api.post('/topics', data),
  update: (id, data) => api.put(`/topics/${id}`, data),
  delete: (id) => api.delete(`/topics/${id}`),
  markComplete: (id) => api.post(`/topics/${id}/complete`),
};

export const questionService = {
  getAll: (params) => api.get('/questions', { params }),
  getById: (id) => api.get(`/questions/${id}`),
  create: (data) => api.post('/questions', data),
  update: (id, data) => api.put(`/questions/${id}`, data),
  delete: (id) => api.delete(`/questions/${id}`),
  checkAnswer: (id, answer) => api.post(`/questions/${id}/check`, { answer }),
};

export const testService = {
  getAll: (params) => api.get('/tests', { params }),
  getById: (id) => api.get(`/tests/${id}`),
  create: (data) => api.post('/tests', data),
  customGenerate: (data) => api.post('/tests/custom-generate', data),
  customize: (id, data) => api.post(`/tests/${id}/customize`, data),
  update: (id, data) => api.put(`/tests/${id}`, data),
  delete: (id) => api.delete(`/tests/${id}`),
};

export const attemptService = {
  start: (testId) => api.post('/attempts/start', { testId }),
  saveAnswer: (id, data) => api.put(`/attempts/${id}/answer`, data),
  submit: (id) => api.post(`/attempts/${id}/submit`),
  getById: (id) => api.get(`/attempts/${id}`),
};

export const resultService = {
  getById: (id) => api.get(`/results/${id}`),
  getMyResults: () => api.get('/results/student/me'),
  getTestResults: (testId) => api.get(`/results/test/${testId}`),
};

export const analyticsService = {
  getStudentAnalytics: () => api.get('/analytics/student'),
  getFacultyAnalytics: () => api.get('/analytics/faculty'),
  getFacultySubjectStudents: (subjectId) => api.get(`/analytics/faculty/subject/${subjectId}/students`),
  getAdminAnalytics: () => api.get('/analytics/admin'),
};

export const studyPlanService = {
  getMyPlan: () => api.get('/study-plans/me'),
  createPlan: (data) => api.post('/study-plans', data),
  completeDay: (id, data) => api.put(`/study-plans/${id}/complete-day`, data),
};

export const notificationService = {
  getAll: () => api.get('/notifications'),
  markRead: (id) => api.put(`/notifications/${id}/read`),
  markAllRead: () => api.put('/notifications/read-all'),
};

export const leaderboardService = {
  get: (params) => api.get('/leaderboard', { params }),
};

export const aiService = {
  chat: (message, context) => api.post('/ai/chat', { message, context }),
};

export const userService = {
  getAll: (params) => api.get('/users', { params }),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};

export const studyMaterialService = {
  getAll: (params) => api.get('/study-materials', { params }),
  getById: (id) => api.get(`/study-materials/${id}`),
  create: (data) => api.post('/study-materials', data),
  update: (id, data) => api.put(`/study-materials/${id}`, data),
  delete: (id) => api.delete(`/study-materials/${id}`),
};

export const uploadService = {
  uploadFile: (fileData) => api.post('/upload', fileData),
  parseQuestions: (data) => api.post('/upload/parse-questions', data),
};

