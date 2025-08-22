const API_URL = import.meta.env.VITE_API_URL;
import { addAuthHeader, handleResponse } from './api/interceptors';

// Add timeout to fetch requests
const TIMEOUT_MS = 10000;

async function fetchWithTimeout(url: string, options: RequestInit = {}) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    return response;
  } catch (err) {
    clearTimeout(id);
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Request timed out');
    }
    throw err;
  }
}

interface ApiResponse<T> {
  data?: T;
  error?: string;
}

export async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const headers = {
      'Content-Type': 'application/json',
      ...addAuthHeader(options.headers),
    };

    const response = await fetchWithTimeout(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    handleResponse(response);

    let data;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    }

    if (!response.ok) {
      throw new Error(data?.error || response.statusText || 'Er is een fout opgetreden');
    }

    return { data };
  } catch (err) {
    console.error('API Error:', err);
    return { 
      error: err instanceof Error ? err.message : 'Er is een fout opgetreden'
    };
  }
}