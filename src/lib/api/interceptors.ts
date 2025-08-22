import { getStoredToken } from '../auth/storage';

export function addAuthHeader(headers: HeadersInit = {}): HeadersInit {
  const token = getStoredToken();
  if (token) {
    return {
      ...headers,
      'Authorization': `Bearer ${token}`,
    };
  }
  return headers;
}

export function handleResponse(response: Response) {
  if (response.status === 401) {
    // Handle unauthorized - redirect to login
    localStorage.clear(); // Clear all stored data
    window.location.href = '/auth';
  }
  if (response.status === 404) {
    throw new Error('API endpoint niet gevonden');
  }
  if (response.status >= 500) {
    throw new Error('Er is een serverfout opgetreden');
  }
  return response;
}