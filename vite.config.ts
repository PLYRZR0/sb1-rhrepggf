import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  envDir: '.',
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-components': [
            './src/components/ui/Alert.tsx',
            './src/components/ui/Badge.tsx',
            './src/components/ui/Button.tsx',
            './src/components/ui/Container.tsx',
            './src/components/ui/Modal.tsx',
            './src/components/ui/LoadingSpinner.tsx'
          ],
          'chat': [
            './src/components/chat/ChatButton.tsx',
            './src/components/chat/ChatHeader.tsx',
            './src/components/chat/ChatList.tsx',
            './src/components/chat/ChatRoom.tsx',
            './src/components/chat/MessageInput.tsx'
          ],
          'admin': [
            './src/pages/admin/AdminDashboardPage.tsx',
            './src/pages/admin/AuditLogPage.tsx',
            './src/pages/admin/UsersPage.tsx'
          ]
        }
      }
    },
    target: 'esnext',
    minify: 'esbuild',
    cssMinify: true,
    sourcemap: true,
    chunkSizeWarningLimit: 1000
  },
  resolve: {
    alias: {
      'crypto': 'crypto-js'
    }
  },
  optimizeDeps: {
    exclude: ['lucide-react']
  },
  server: {
    port: 3000,
    host: true
  },
});