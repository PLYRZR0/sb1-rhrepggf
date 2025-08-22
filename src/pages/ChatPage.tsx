import { Container } from '../components/ui/Container';
import { ChatList } from '../components/chat/ChatList';
import { ChatRoom } from '../components/chat/ChatRoom';
import { ChatHeader } from '../components/chat/ChatHeader';
import { useAuth } from '../lib/auth/hooks';
import { useChat } from '../lib/chat/hooks';
import { Navigate } from 'react-router-dom';
import { MetaTags } from '../components/seo/MetaTags';

export default function ChatPage() {
  const { user } = useAuth();
  const { activeRoom, setActiveRoom } = useChat();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <Container>
      <MetaTags
        title="Berichten"
        description="Chat met kopers en verkopers over lease overnames."
      />

      <div className="py-8">
        <h1 className="text-3xl font-bold text-white mb-8">
          Mijn <span className="text-gold-400">Berichten</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg overflow-hidden">
            <ChatList
              onSelectRoom={room => setActiveRoom(room)}
              selectedRoom={activeRoom}
            />
          </div>

          <div className="lg:col-span-2">
            {activeRoom ? (
              <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg overflow-hidden">
                <ChatHeader />
                <ChatRoom />
              </div>
            ) : (
              <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-8 text-center">
                <p className="text-gray-400">
                  Selecteer een chat om berichten te bekijken
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}