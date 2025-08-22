export interface MfaSettings {
  enabled: boolean;
  secret?: string;
  backupCodes: string[];
}

export interface PrivacySettings {
  showEmail: boolean;
  showPhone: boolean;
  allowMessages: boolean;
  marketingConsent: boolean;
  dataProcessingConsent: boolean;
}

export interface ConsentLog {
  id: string;
  userId: string;
  consentType: 'marketing' | 'data_processing';
  consented: boolean;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}

export interface DataProcessingLog {
  id: string;
  userId: string;
  action: string;
  description: string;
  processor: string;
  purpose: string;
  legalBasis: string;
  retentionPeriod: string;
  createdAt: string;
}