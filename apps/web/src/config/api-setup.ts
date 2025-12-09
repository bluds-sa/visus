import axios from 'axios';
import { authStorage } from '../lib/api/auth';

/**
 * Configure Axios defaults for Kubb-generated API client
 * This sets up the base URL and authentication interceptor
 */
export function setupApiClient() {
  // Set base URL from environment variable
  axios.defaults.baseURL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

  // Add request interceptor to attach auth token to all requests
  axios.interceptors.request.use(
    (config) => {
      const token = authStorage.getToken();
      
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Add response interceptor to handle auth errors
  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      // If we get a 401 Unauthorized, clear auth and redirect to login
      if (error.response?.status === 401) {
        authStorage.clear();
        
        // Only redirect if we're not already on a public page
        if (!window.location.pathname.startsWith('/_public') && 
            !window.location.pathname.startsWith('/login')) {
          window.location.href = '/login';
        }
      }
      
      return Promise.reject(error);
    }
  );
}
