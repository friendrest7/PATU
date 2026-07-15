import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export async function fetchProjects(params?: Record<string, string | number | undefined>) {
  const { data } = await api.get('/projects/', { params });
  return data;
}

export async function fetchNews(params?: Record<string, string | number | undefined>) {
  const { data } = await api.get('/news/', { params });
  return data;
}

export async function submitVolunteer(payload: unknown) {
  const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
  const { data } = await api.post('/volunteers/', payload, {
    headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : undefined
  });
  return data;
}

export async function submitDonation(payload: unknown) {
  const { data } = await api.post('/donations/', payload);
  return data;
}

export async function submitContact(payload: unknown) {
  const { data } = await api.post('/contact/', payload);
  return data;
}

export async function askAssistant(payload: { message: string; locale: string }) {
  const { data } = await api.post('/assistant/chat/', payload);
  return data as { reply: string };
}

export async function login(payload: { email: string; password: string }) {
  const { data } = await api.post('/auth/login/', payload);
  return data as { access: string; refresh: string };
}

export async function registerAccount(payload: Record<string, string>) {
  const { data } = await api.post('/auth/register/', payload);
  return data;
}

export async function requestPasswordReset(payload: { email: string }) {
  const { data } = await api.post('/auth/forgot-password/', payload);
  return data;
}

export async function confirmPasswordReset(payload: { email: string; password: string }) {
  const { data } = await api.post('/auth/reset-password/', payload);
  return data;
}

export async function verifyEmail(payload: { email: string }) {
  const { data } = await api.post('/auth/verify-email/', payload);
  return data;
}
