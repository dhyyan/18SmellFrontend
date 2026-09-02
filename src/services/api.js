import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

// Create configured Axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Crucial for CORS sessions/cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to inject JWT token in Authorization header
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to format responses
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error.response?.data || error);
  }
);

export const productAPI = {
  getAll: () => apiClient.get('/products'),
  getById: (id) => apiClient.get(`/products/${id}`),
};

export const categoryAPI = {
  getAll: () => apiClient.get('/categories'),
};

export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  verifyOtp: (data) => apiClient.post('/auth/verify-otp', data),
  resendOtp: (data) => apiClient.post('/auth/resend-otp', data),
  login: (data) => apiClient.post('/auth/login', data),
  getMe: () => apiClient.get('/auth/me'),
  logout: () => apiClient.get('/auth/logout'),
};

export const cartAPI = {
  get: () => apiClient.get('/cart'),
  update: (items) => apiClient.post('/cart', { items }),
  checkStock: () => apiClient.get('/cart/check-stock'),
};

export const wishlistAPI = {
  get: () => apiClient.get('/wishlist'),
  update: (products) => apiClient.post('/wishlist', { products }),
};

export const orderAPI = {
  create: (data) => apiClient.post('/orders/create', data),
  verifyPayment: (id, data) => apiClient.post(`/orders/verify-payment/${id}`, data),
  list: () => apiClient.get('/orders/list'),
  getById: (id) => apiClient.get(`/orders/${id}`),
};

export default apiClient;
