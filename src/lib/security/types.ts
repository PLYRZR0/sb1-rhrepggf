export interface SecurityLog {
  id: string;
  user_id: string;
  event_type: string;
  details: Record<string, any>;
  ip_address?: string;
  user_agent?: string;
  created_at: string;
}

export interface DataProcessingLog {
  id: string;
  user_id: string;
  action: string;
  description: string;
  processor: string;
  purpose: string;
  legal_basis: string;
  retention_period: string;
  created_at: string;
}