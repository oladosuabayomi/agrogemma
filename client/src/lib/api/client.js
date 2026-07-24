import axios from 'axios';

/**
 * Central axios instance for AgroGemma.
 *
 * The whole point of this file is that when the backend is ready, someone
 * only has to do ONE thing: set NEXT_PUBLIC_API_BASE_URL (and flip
 * NEXT_PUBLIC_USE_MOCK_API to "false") in .env.local. Nothing else in the
 * app needs to change — every call already goes through `endpoints.js`,
 * which routes to either this client or the local mock adapter.
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';

export const USE_MOCK_API =
  (process.env.NEXT_PUBLIC_USE_MOCK_API ?? 'true').toString() === 'true';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: Number(process.env.NEXT_PUBLIC_API_TIMEOUT) || 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach an auth token automatically if one is stored (e.g. after login).
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = window.localStorage.getItem('agrogemma_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Normalize errors and gracefully flag offline/network failures so the UI
// can fall back to on-device behaviour instead of showing a raw axios error.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const isNetworkError = !error.response;
    const normalized = {
      message:
        error.response?.data?.message ||
        error.message ||
        'Something went wrong talking to the server.',
      status: error.response?.status ?? null,
      offline: isNetworkError,
      raw: error,
    };
    return Promise.reject(normalized);
  }
);

export default apiClient;
