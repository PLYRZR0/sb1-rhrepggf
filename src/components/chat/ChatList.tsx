import { MessageCircle } from 'lucide-react';
import { useChat } from '../../lib/chat/hooks';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { ErrorState } from '../ui/ErrorState';
import { EmptyState } from '../ui/EmptyState';
import type { ChatRoom } from '../../lib/chat/types';

interface ChatListProps {
  onSelectRoom: (room: ChatRoom) => void;
  selectedRoom: ChatRoom | null;
}

export function ChatList({ onSelectRoom, selectedRoom }: ChatListProps) {
  const { rooms, loading, error } = useChat();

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
        title="Chats konden niet worden geladen"
        message={error}
        className="h-96"
      />
    );
  }

  if (rooms.length === 0) {
    return (
      <EmptyState
        icon={MessageCircle}
        title="Geen actieve chats"
        message="Start een gesprek door op een advertentie te reageren"
        className="h-96"
      />
    );
  }

  return (
    <div className="divide-y divide-gold-500/10">
      {rooms.map((room) => (
        <button
          key={room.id}
          onClick={() => onSelectRoom(room)}
          className={`w-full p-4 text-left hover:bg-gold-400/5 transition-colors ${
            selectedRoom?.id === room.id ? 'bg-gold-400/10' : ''
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-dark-800/50 rounded-full flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-gold-400" />
            </div>
            <div>
              <p className="font-medium text-white">
                {room.car?.brand} {room.car?.model}
              </p>
              <p className="text-sm text-gray-400">
                {room.buyer?.displayName || room.seller?.displayName}
              </p>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}