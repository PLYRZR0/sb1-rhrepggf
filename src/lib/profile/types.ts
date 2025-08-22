export interface Profile {
  id: string;
  userId: string;
  displayName: string;
  bio?: string;
  avatarUrl?: string;
  contactEmail: string;
  contactPhone?: string;
  isBusinessAccount: boolean;
  businessDetails?: {
    name: string;
    kvkNumber: string;
    btwNumber: string;
  };
  preferences: {
    emailNotifications: boolean;
    pushNotifications: boolean;
    newsletter: boolean;
  };
  createdAt: string;
  updatedAt: string;
}