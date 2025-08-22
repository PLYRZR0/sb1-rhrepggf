import type { User } from '../auth/types';
import type { Car } from '../cars/types';
import type { Profile } from '../profile/types';
import type { ChatRoom, ChatMessage } from '../chat/types'; 
import type { Favorite } from '../favorites/types'; 
import type { Notification } from '../notifications/types'; 
import type { SecurityLog } from '../security/types';
import type { DataProcessingLog } from '../security/types';
import type { AuditLog } from '../types/admin';

export interface Collections {
  users: User[];
  profiles: Profile[];
  cars: Car[];
  favorites: Favorite[];
  chat_rooms: ChatRoom[];
  chat_messages: ChatMessage[];
  notifications: Notification[];
  security_logs: SecurityLog[];
  data_processing_logs: DataProcessingLog[];
  audit_logs: AuditLog[];
  mfa_settings: {
    user_id: string;
    secret: string;
    enabled: boolean;
    backup_codes: string[];
  }[];
  privacy_settings: {
    user_id: string;
    show_email: boolean;
    show_phone: boolean;
    allow_messages: boolean;
    marketing_consent: boolean;
    data_processing_consent: boolean;
  }[];
}

export const collections: Collections = {
  users: [],
  profiles: [],
  cars: [],
  favorites: [],
  chat_rooms: [],
  chat_messages: [],
  notifications: [],
  security_logs: [],
  data_processing_logs: [],
  audit_logs: [],
  mfa_settings: [],
  privacy_settings: []
};