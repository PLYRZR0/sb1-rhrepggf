export interface ChatRoom {
  id: string;
  carId: string;
  buyerId: string;
  sellerId: string;
  createdAt: string;
  updatedAt: string;
  status: 'active' | 'archived';
  car?: {
    brand: string;
    model: string;
    year: number;
  };
  buyer?: {
    displayName: string;
  };
  seller?: {
    displayName: string;
  };
}

export interface ChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  content: string;
  createdAt: string;
  read: boolean;
}

export interface ChatContextType {
  rooms: ChatRoom[];
  activeRoom: ChatRoom | null;
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  createRoom: (carId: string, sellerId: string) => Promise<string>;
  setActiveRoom: (room: ChatRoom | null) => void;
  markAsRead: (messageIds: string[]) => Promise<void>;
}