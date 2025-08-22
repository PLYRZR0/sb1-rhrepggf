import { useEffect, useRef } from 'react';
import { useChat } from '../../lib/chat/hooks';
import { useAuth } from '../../lib/auth/hooks';
import { MessageInput } from './MessageInput';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { ErrorState } from '../ui/ErrorState';
import { EmptyState } from '../ui/EmptyState';
import { MessageCircle } from 'lucide-react';

export function ChatRoom() {
  const { user } = useAuth();
  const { messages, loading, error, sendMessage, markAsRead } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

    // Mark unread messages as read
    const unreadMessages = messages
      .filter(msg => !msg.read && msg.senderId !== user?.id)
      .map(msg => msg.id);

    if (unreadMessages.length > 0) {
      markAsRead(unreadMessages);
    }
  }, [messages, user?.id, markAsRead]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        title="Chat kon niet worden geladen"
        message={error}
        className="h-96"
      />
    );
  }

  if (messages.length === 0) {
    return (
      <EmptyState
        icon={MessageCircle}
        title="Nog geen berichten"
        message="Begin een gesprek door een bericht te sturen"
        className="h-96"
      />
    );
  }

  return (
    <div className="flex flex-col h-[600px]">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.senderId === user?.id ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[70%] rounded-lg px-4 py-2 ${
                message.senderId === user?.id
                  ? 'bg-gold-400/10 text-white'
                  : 'bg-dark-800/50 text-gray-300'
              }`}
            >
              <p className="break-words">{message.content}</p>
              <p className="text-xs mt-1 opacity-60">
                {new Date(message.createdAt).toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <MessageInput onSend={sendMessage} />
    </div>
  );
}