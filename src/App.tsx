import { RouterProvider } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { router } from './routes';
import { AuthProvider } from './lib/auth/provider';
import { NotificationProvider } from './lib/notifications/provider';
import { ChatProvider } from './lib/chat/provider';

function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <NotificationProvider>
          <ChatProvider>
            <RouterProvider router={router} />
          </ChatProvider>
        </NotificationProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;