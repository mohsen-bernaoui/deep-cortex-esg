import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

// Request interceptor: attach stored JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

// Response interceptor: capture silently refreshed token + handle 401
api.interceptors.response.use(
  (response) => {
    const newToken = response.headers["authorization"];
    if (newToken) {
      localStorage.setItem("token", newToken);
    }
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Only redirect when a token exists (session expiry), not on unauthenticated requests
      const token = localStorage.getItem("token");
      if (token) {
        localStorage.clear();
        window.location.href = "/seconnecter";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
