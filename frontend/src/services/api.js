import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to requests if available
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('learnova_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for consistent error extraction
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'An unexpected error occurred. Please try again.';
    return Promise.reject(new Error(message));
  }
);

// ==================== AUTH APIS ====================
export const authApi = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (userData) => apiClient.post('/auth/register', userData),
  getMe: () => apiClient.get('/auth/me'),
};

// ==================== PROFILE APIS ====================
export const profileApi = {
  getProfile: () => apiClient.get('/profile'),
  updateProfile: (profileData) => apiClient.put('/profile', profileData),
  updateName: (fullName) => apiClient.put('/profile/name', { fullName }),
  uploadAvatar: (formData) =>
    apiClient.post('/profile/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  changePassword: (passwordData) => apiClient.post('/profile/password', passwordData),
};

// ==================== COURSES & SYLLABUS ====================
export const coursesApi = {
  getCourses: (semester) => apiClient.get(semester ? `/courses?semester=${semester}` : '/courses'),
  getCourse: (id) => apiClient.get(`/courses/${id}`),
  createCourse: (courseData) => apiClient.post('/courses', courseData),
  deleteCourse: (id) => apiClient.delete(`/courses/${id}`),
  addTopic: (courseId, topicData) => apiClient.post(`/courses/${courseId}/topics`, topicData),
  toggleTopicStatus: (topicId, completed) =>
    apiClient.patch(`/courses/topics/${topicId}/status`, { completed }),
};

// ==================== DIAGNOSTIC ASSESSMENT ====================
export const assessmentApi = {
  getDiagnosticQuestions: (courseId) => apiClient.get(`/diagnostic/questions?courseId=${courseId || ''}`),
  submitDiagnostic: (data) => apiClient.post('/diagnostic/submit', data),
};

// ==================== WEAK TOPICS ====================
export const weakTopicsApi = {
  getWeakTopics: () => apiClient.get('/weak-topics'),
  triggerAnalysis: () => apiClient.post('/weak-topics/analyze'),
};

// ==================== STUDY PLAN ====================
export const studyPlanApi = {
  getPlan: () => apiClient.get('/study-plan'),
  generatePlan: () => apiClient.post('/study-plan/generate'),
  completeTask: (taskId) => apiClient.patch(`/study-plan/tasks/${taskId}/complete`),
  rescheduleTask: (taskId, newDate) =>
    apiClient.patch(`/study-plan/tasks/${taskId}/reschedule`, { newDate }),
};

// ==================== AI NOTES ====================
export const notesApi = {
  generateNotes: (topic, courseId) => apiClient.post('/notes/generate', { topic, courseId }),
  getSavedNotes: () => apiClient.get('/notes/saved'),
  saveNote: (noteData) => apiClient.post('/notes/save', noteData),
  getNote: (id) => apiClient.get(`/notes/${id}`),
};

// ==================== ADAPTIVE QUIZ ====================
export const quizApi = {
  generateQuiz: (params) => apiClient.post('/quizzes/generate', params),
  submitQuiz: (quizId, answers) => apiClient.post(`/quizzes/${quizId}/submit`, { answers }),
  getHistory: () => apiClient.get('/quizzes/history'),
  getQuizDetails: (id) => apiClient.get(`/quizzes/${id}`),
};

// ==================== STUDY ASSISTANT ====================
export const assistantApi = {
  sendMessage: (message) => apiClient.post('/assistant/chat', { message }),
  getHistory: () => apiClient.get('/assistant/history'),
};

// ==================== ANALYTICS & DASHBOARD ====================
export const analyticsApi = {
  getOverview: () => apiClient.get('/dashboard/overview'),
  getAnalytics: () => apiClient.get('/analytics'),
};

export default apiClient;
