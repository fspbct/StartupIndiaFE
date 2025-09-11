// utils/axiosConfig.js
import axios from 'axios';
import { API } from '../api';


// Create axios instance with credentials
const axiosInstance = axios.create({
  baseURL: API,
  withCredentials: true, // Always send cookies
});

// Response interceptor for token refresh
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Try to refresh token
        const refreshResponse = await axiosInstance.post('/users/refresh-token');
        
        if (refreshResponse.data.success) {
          const newAccessToken = refreshResponse.data.accessToken;
          
          // Update stored access token
          localStorage.setItem('accessToken', newAccessToken);
          
          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return axiosInstance(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed - redirect to login
        localStorage.removeItem('accessToken');
        localStorage.removeItem('userRole');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
