import axios from 'axios';

const DEFAULT_PROD_BACKEND_URL = 'https://ssgloblepublicschool-production.up.railway.app';

export const normalizeBackendBaseUrl = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return DEFAULT_PROD_BACKEND_URL;
  }

  let normalized = rawUrl.trim().replace(/\/+$/, '');
  if (!normalized) {
    return DEFAULT_PROD_BACKEND_URL;
  }

  if (!/^https?:\/\//i.test(normalized) && !normalized.startsWith('/')) {
    normalized = `https://${normalized}`;
  }

  return normalized.replace(/\/api$/i, '') || DEFAULT_PROD_BACKEND_URL;
};

export const normalizeApiBaseUrl = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return `${DEFAULT_PROD_BACKEND_URL}/api`;
  }

  let normalized = rawUrl.trim().replace(/\/+$/, '');
  if (!normalized) {
    return `${DEFAULT_PROD_BACKEND_URL}/api`;
  }

  if (!/^https?:\/\//i.test(normalized) && !normalized.startsWith('/')) {
    normalized = `https://${normalized}`;
  }

  if (normalized === '/api' || /\/api$/i.test(normalized)) {
    return normalized;
  }

  return `${normalized}/api`;
};

// Get production Railway backend URL or local Vite proxy based on environment
export const getBackendBaseUrl = () => {
  const isLocal =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  if (isLocal) {
    return 'http://localhost:5000';
  }

  const envApiUrl = import.meta.env?.VITE_API_URL;
  if (envApiUrl) {
    return normalizeBackendBaseUrl(envApiUrl);
  }

  return DEFAULT_PROD_BACKEND_URL;
};

export const getApiBaseUrl = () => {
  const isLocal =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  if (isLocal) {
    return '/api';
  }

  return normalizeApiBaseUrl(import.meta.env?.VITE_API_URL);
};

// Helper function to resolve image URLs cleanly in production
export const getImageUrl = (imagePath) => {
  if (!imagePath) return '/school.webp';
  if (typeof imagePath !== 'string') return '/school.webp';

  // Handle hero-4 image filename variations
  if (imagePath.includes('hero-4')) {
    return '/hero-4.webp';
  }

  const backendHost = getBackendBaseUrl();

  // If DB contains a localhost / 127.0.0.1 URL but app is running in production, replace with backendHost
  if (imagePath.startsWith('http://localhost') || imagePath.startsWith('http://127.0.0.1')) {
    const isLocalClient =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

    if (!isLocalClient) {
      // Replace http://localhost:5000/uploads/... with https://ssgloble.../uploads/...
      const relative = imagePath.replace(/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?/, '');
      return `${backendHost}${relative}`;
    }
    return imagePath;
  }

  // Full HTTP/HTTPS external URL
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }

  // Relative uploaded backend image path: /uploads/...
  if (imagePath.startsWith('/uploads/')) {
    return `${backendHost}${imagePath}`;
  }

  // Ensure relative static paths start with '/'
  if (!imagePath.startsWith('/')) {
    return `/${imagePath}`;
  }

  return imagePath;
};

const API = axios.create({
  baseURL: getApiBaseUrl(),
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach bearer token from localStorage if present
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle auth errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        sessionStorage.setItem('sessionExpiredMsg', 'Your session has expired. Please sign in again.');
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);



export default API;
