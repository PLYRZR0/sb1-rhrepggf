import { request } from '../api';
import type { MfaSettings, PrivacySettings } from '../../types/security';

export async function setupMfa() {
  return request<{ secret: string; qrCode: string }>('/security/mfa/setup');
}

export async function verifyMfa(token: string) {
  return request<{ success: boolean }>('/security/mfa/verify', {
    method: 'POST',
    body: JSON.stringify({ token }),
  });
}

export async function disableMfa(token: string) {
  return request<{ success: boolean }>('/security/mfa/disable', {
    method: 'POST',
    body: JSON.stringify({ token }),
  });
}

export async function getPrivacySettings() {
  return request<PrivacySettings>('/security/privacy');
}

export async function updatePrivacySettings(settings: Partial<PrivacySettings>) {
  return request<PrivacySettings>('/security/privacy', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
}