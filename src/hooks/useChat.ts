import { getRooms, getMessages, sendMessage, createRoom } from '../lib/api/chat';
import type { ChatRoom, ChatMessage } from '../types/chat';

export function useChat() {
  const [rooms, setRooms] = useState<ChatRoom[]>([]);
  const [activeRoom, setActiveRoom] = useState<ChatRoom | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRooms() {
      try {
        setLoading(true);
        setError(null);
        const { data, error } = await getRooms();
        if (error) throw error;
        setRooms(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load chat rooms');
      } finally {
        setLoading(false);
      }
    }
    fetchRooms();
  }, [user?.id]);

  const sendMessage = async (content: string) => {
    if (!activeRoom) return;
    try {
      const { error } = await sendMessage(activeRoom.id, content);
      if (error) throw error;
    } catch (err) {
      throw err;
    }
  };

  const createRoom = async (carId: string, sellerId: string) => {
    try {
      const { data, error } = await createRoom(carId, sellerId);
      if (error) throw error;
      return data?.id;
    } catch (err) {
      throw err;
    }
  };