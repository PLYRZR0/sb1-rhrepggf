import { useState, useEffect, type ReactNode } from 'react';
import { NotificationContext } from './context';
import { db } from '../database/storage';
import { realtime } from '../realtime';
import { useAuth } from '../auth/hooks';
import type { Notification } from '../../types/notifications';

interface NotificationProviderProps {
  children: ReactNode;
}

export function NotificationProvider({ children }: NotificationProviderProps) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setNotifications([]);
      setLoading(false);
      return;
    }

    // Load initial notifications
    const data = db.find<Notification>('notifications', { userId: user.id });
    setNotifications(data || []);
    setLoading(false);

    // Subscribe to new notifications
    const unsubscribe = realtime.subscribe(`notifications:${user.id}`, (notification) => {
      setNotifications(prev => [notification, ...prev]);
    });

    return () => {
      unsubscribe();
    };
  }, [user]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const addNotification = async (notification: Omit<Notification, 'id' | 'createdAt' | 'read' | 'userId'>) => {
    if (!user) return;

    const newNotification = db.insert<Notification>('notifications', {
      ...notification,
      userId: user.id,
      createdAt: new Date().toISOString(),
      read: false
    });

    setNotifications(prev => [newNotification, ...prev]);
    realtime.publish(`notifications:${user.id}`, newNotification);
  };

  const markAsRead = async (id: string) => {
    const updated = db.update<Notification>('notifications', id, { read: true });
    if (updated) {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    }
  };

  const markAllAsRead = async () => {
    const updatedNotifications = notifications.map(n => ({ ...n, read: true }));
    updatedNotifications.forEach(n => {
      db.update('notifications', n.id, { read: true });
    });
    setNotifications(updatedNotifications);
  };

  const removeNotification = async (id: string) => {
    const success = db.delete('notifications', id);
    if (success) {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        removeNotification
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}