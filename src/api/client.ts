import axios from "axios";
import { useAuthStore } from "../stores/auth-store";

const BASE_URL = import.meta.env.VITE_API_URL;

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add API key to protected routes
apiClient.interceptors.request.use((config) => {
  const apiKey = useAuthStore.getState().apiKey;

  if (apiKey) {
    config.headers.ApiKey = apiKey;
  }

  return config;
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);
