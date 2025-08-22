import { MessageCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { useChat } from '../../lib/chat/hooks';
import { useAuth } from '../../lib/auth/hooks';
import { useNavigate } from 'react-router-dom';

interface ChatButtonProps {
  carId: string;
  sellerId: string;
}

export function ChatButton({ carId, sellerId }: ChatButtonProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createRoom } = useChat();

  const handleClick = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }

    try {
      const roomId = await createRoom(carId, sellerId);
      navigate(`/chat/${roomId}`);
    } catch (err) {
      console.error('Failed to create chat room:', err);
    }
  };

  return (
    <Button onClick={handleClick} variant="primary" className="w-full">
      <MessageCircle className="w-5 h-5 mr-2" />
      Chat met verkoper
    </Button>
  );
}