import { createContext, useState, useEffect, type ReactNode } from 'react';
import { getRooms, getMessages, createRoom, sendMessage, markMessagesAsRead } from './api';
import { useAuth } from '../auth/hooks';
import type { ChatContextType, ChatRoom, ChatMessage } from './types';

export const ChatContext = createContext<ChatContextType | undefined>(undefined);

interface ChatProviderProps {
  children: ReactNode;
}

export function ChatProvider({ children }: ChatProviderProps) {
  const { user } = useAuth();
  const [rooms, setRooms] = useState<ChatRoom[]>([]);
  const [activeRoom, setActiveRoom] = useState<ChatRoom | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load rooms
  useEffect(() => {
    async function loadRooms() {
      if (!user) {
        setRooms([]);
        setActiveRoom(null);
        setMessages([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await getRooms(user.id);
        setRooms(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load chat rooms');
      } finally {
        setLoading(false);
      }
    }

    loadRooms();
  }, [user]);

  // Load messages when active room changes
  useEffect(() => {
    async function loadMessages() {
      if (!activeRoom) {
        setMessages([]);
        return;
      }

      try {
        const data = await getMessages(activeRoom.id);
        setMessages(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load messages');
      }
    }

    loadMessages();
  }, [activeRoom]);

  const handleSendMessage = async (content: string) => {
    if (!user || !activeRoom) return;

    try {
      const message = await sendMessage(activeRoom.id, user.id, content);
      setMessages(prev => [...prev, message]);
    } catch (err) {
      throw err;
    }
  };

  const handleCreateRoom = async (carId: string, sellerId: string) => {
    if (!user) throw new Error('Not authenticated');

    try {
      const room = await createRoom(carId, user.id, sellerId);
      setRooms(prev => [room, ...prev]);
      return room.id;
    } catch (err) {
      throw err;
    }
  };

  const handleMarkAsRead = async (messageIds: string[]) => {
    try {
      await markMessagesAsRead(messageIds);
      setMessages(prev =>
        prev.map(msg =>
          messageIds.includes(msg.id) ? { ...msg, read: true } : msg
        )
      );
    } catch (err) {
      throw err;
    }
  };

  return (
    <ChatContext.Provider
      value={{
        rooms,
        activeRoom,
        messages,
        loading,
        error,
        sendMessage: handleSendMessage,
        createRoom: handleCreateRoom,
        setActiveRoom,
        markAsRead: handleMarkAsRead
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}