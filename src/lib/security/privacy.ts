import { db } from '../database/storage';
import type { PrivacySettings } from '../../types/security';

export async function getPrivacySettings(userId: string): Promise<PrivacySettings | null> {
  const settings = db.findOne('privacy_settings', { userId });

  if (!settings) return null;

  return settings;
}

export async function updatePrivacySettings(
  userId: string,
  settings: Partial<PrivacySettings>
): Promise<void> {
  const existing = db.findOne('privacy_settings', { userId });
  if (existing) {
    db.update('privacy_settings', existing.id, {
      showEmail: settings.showEmail,
      showPhone: settings.showPhone,
      allowMessages: settings.allowMessages,
      marketingConsent: settings.marketingConsent,
      dataProcessingConsent: settings.dataProcessingConsent
    });
  } else {
    db.insert('privacy_settings', {
      userId,
      showEmail: settings.showEmail,
      showPhone: settings.showPhone,
      allowMessages: settings.allowMessages,
      marketingConsent: settings.marketingConsent,
      dataProcessingConsent: settings.dataProcessingConsent,
      createdAt: new Date().toISOString()
    });
  }
}

export async function logDataProcessing(
  userId: string,
  action: string,
  description: string,
  processor: string,
  purpose: string,
  legalBasis: string,
  retentionPeriod: string
): Promise<void> {
  await db.insert('data_processing_logs', {
    userId,
    action,
    description,
    processor,
    purpose,
    legalBasis,
    retentionPeriod,
    createdAt: new Date().toISOString()
  });
}