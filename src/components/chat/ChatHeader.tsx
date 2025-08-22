import { useChat } from '../../lib/chat/hooks';
import { useAuth } from '../../lib/auth/hooks';
import { Car } from 'lucide-react';

export function ChatHeader() {
  const { user } = useAuth();
  const { activeRoom } = useChat();

  if (!activeRoom) return null;

  const isCurrentUserBuyer = user?.id === activeRoom.buyerId;
  const otherUser = isCurrentUserBuyer ? activeRoom.seller : activeRoom.buyer;

  return (
    <div className="p-4 border-b border-gold-500/10">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-dark-800/50 rounded-full flex items-center justify-center">
          <Car className="w-6 h-6 text-gold-400" />
        </div>
        <div>
          <h2 className="font-medium text-white">
            {activeRoom.car?.brand} {activeRoom.car?.model} ({activeRoom.car?.year})
          </h2>
          <p className="text-sm text-gray-400">
            {isCurrentUserBuyer ? 'Verkoper' : 'Koper'}: {otherUser?.displayName}
          </p>
        </div>
      </div>
    </div>
  );
}