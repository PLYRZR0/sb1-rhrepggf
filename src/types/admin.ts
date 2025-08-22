export interface AdminUser {
  id: string;
  email: string;
  role: 'admin' | 'user';
  isActive: boolean;
  createdAt: string;
  lastLogin: string | null;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  details: Record<string, any>;
  createdAt: string;
  userEmail: string;
}

export interface AdminStats {
  totalUsers: number;
  totalListings: number;
  totalMessages: number;
  activeUsers: number;
}