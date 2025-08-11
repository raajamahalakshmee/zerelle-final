import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1',
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // If sending FormData, let the browser set the multipart boundary
    if (config.data instanceof FormData) {
      if (config.headers && 'Content-Type' in config.headers) {
        delete config.headers['Content-Type'];
      }
    } else {
      // Default to JSON for non-FormData requests
      if (config.headers) {
        config.headers['Content-Type'] = 'application/json';
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      // Prevent infinite reload loop by checking if we're already on auth pages
      const currentPath = window.location.pathname;
      if (currentPath !== '/login' && currentPath !== '/signup' && currentPath !== '/') {
        // Use replace instead of href to avoid adding to history
        window.location.replace('/login');
      }
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  signup: (userData) => api.post('/auth/signup', userData),
  getProfile: () => api.get('/auth/me'),
  updateProfile: (userData) => api.put('/auth/profile', userData),
};



// Quiz API calls
export const quizAPI = {
  submitQuiz: (answers) => api.post('/quiz/submit', answers),
  getResults: () => api.get('/quiz/results'),
  getHistory: () => api.get('/preferences/quiz-history'),
  getLatestQuiz: () => api.get('/preferences/latest-quiz'),
};

// User preferences API calls
export const preferencesAPI = {
  savePreferences: (preferences) => api.post('/preferences', preferences),
  getPreferences: () => api.get('/preferences'),
  updatePreferences: (preferences) => api.put('/preferences', preferences),
  saveQuizResults: (quizData) => api.post('/preferences/quiz-results', quizData),
};

// Product API calls
export const productAPI = {
  getAll: (params = {}) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  getRecommendations: () => api.get('/products/recommendations'),
  search: (query) => api.get('/products/search', { params: { q: query } }),
};

// AI-powered API calls
export const aiAPI = {
  analyzeSkin: (formData) => api.post('/ai/analyze-skin', formData),
  submitAIQuiz: (quizData) => api.post('/ai/submit-ai', quizData),
  getAIRecommendations: (location) => api.get('/ai/recommendations', { params: { location } }),
  trackProgress: (progressData) => api.post('/ai/track-progress', progressData),
  analyzeIngredients: (ingredientData) => api.post('/ai/analyze-ingredients', ingredientData),
  optimizeRoutine: (routineData) => api.post('/ai/optimize-routine', routineData),
};

// Reviews API calls
export const reviewsAPI = {
  list: (params = {}) => api.get('/reviews', { params }),
  stats: () => api.get('/reviews/stats'),
  create: (data) => api.post('/reviews', data),
};

// Generic API call function
export const apiCall = async (endpoint, method = 'GET', data = null, config = {}) => {
  try {
    const response = await api({
      method: method.toLowerCase(),
      url: endpoint,
      data,
      ...config
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default api;
