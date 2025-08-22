import { useState, useEffect, type ReactNode } from 'react';
import { ChatContext } from './context';
import { db } from '../database/storage';
import { realtime } from '../realtime';
import { useAuth } from '../auth/hooks';
import type { ChatRoom, ChatMessage } from './types';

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

  useEffect(() => {
    if (!user) {
      setRooms([]);
      setActiveRoom(null);
      setMessages([]);
      setLoading(false);
      return;
    }

    async function loadRooms() {
      try {
        setLoading(true);
        setError(null);
        const data = db.find<ChatRoom>('chat_rooms', {
          $or: [{ buyerId: user.id }, { sellerId: user.id }]
        });
        setRooms(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load chat rooms');
      } finally {
        setLoading(false);
      }
    }

    loadRooms();

    // Subscribe to new messages
    const unsubscribe = realtime.subscribe(`chat:${user.id}`, (message) => {
      setMessages(prev => [...prev, message]);
    });

    return () => {
      unsubscribe();
    };
  }, [user]);

  const sendMessage = async (content: string) => {
    if (!user || !activeRoom) return;
    try {
      const message = await db.insert<ChatMessage>('chat_messages', {
        roomId: activeRoom.id,
        senderId: user.id,
        content,
        read: false,
        createdAt: new Date().toISOString()
      });
      setMessages(prev => [...prev, message]);
      realtime.publish(`chat:${activeRoom.id}`, message);
    } catch (err) {
      throw err;
    }
  };

  const createRoom = async (carId: string, sellerId: string) => {
    if (!user) throw new Error('User not authenticated');
    try {
      const room = await db.insert<ChatRoom>('chat_rooms', {
        carId,
        buyerId: user.id,
        sellerId,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      setRooms(prev => [room, ...prev]);
      return room.id;
    } catch (err) {
      throw err;
    }
  };

  const markAsRead = async (messageIds: string[]) => {
    if (!user || messageIds.length === 0) return;
    try {
      messageIds.forEach(id => {
        db.update('chat_messages', id, { read: true });
      });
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
        sendMessage,
        createRoom,
        setActiveRoom,
        markAsRead
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}