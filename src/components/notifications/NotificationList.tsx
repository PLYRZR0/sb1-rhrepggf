import { useNotifications } from '../../lib/notifications/hooks';
import { Bell, Check, X } from 'lucide-react';
import { Button } from '../ui/Button';

interface NotificationListProps {
  onClose: () => void;
}

export function NotificationList({ onClose }: NotificationListProps) {
  const { notifications, unreadCount, markAllAsRead, markAsRead, removeNotification } = useNotifications();

  return (
    <div className="bg-dark-900/95 border border-gold-500/10 rounded-lg shadow-xl backdrop-blur-sm overflow-hidden">
      <div className="p-4 border-b border-gold-500/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-gold-400" />
            <h3 className="font-medium text-white">Notificaties</h3>
            {unreadCount > 0 && (
              <span className="bg-gold-400/10 text-gold-400 text-xs px-2 py-0.5 rounded-full">
                {unreadCount} nieuw
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gold-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="mt-2 text-sm text-gold-400 hover:text-gold-300"
          >
            Alles als gelezen markeren
          </button>
        )}
      </div>

      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-4 text-center text-gray-400">
            Geen notificaties
          </div>
        ) : (
          <div className="divide-y divide-gold-500/10">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 ${
                  !notification.read ? 'bg-gold-400/5' : ''
                }`}
              >
                <div className="flex justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-white">
                      {notification.title}
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(notification.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-gold-400 hover:text-gold-300"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => removeNotification(notification.id)}
                      className="text-gray-400 hover:text-red-400"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}