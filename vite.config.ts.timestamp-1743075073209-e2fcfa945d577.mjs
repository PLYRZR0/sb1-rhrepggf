// vite.config.ts
import { defineConfig } from "file:///home/project/node_modules/vite/dist/node/index.js";
import react from "file:///home/project/node_modules/@vitejs/plugin-react/dist/index.mjs";
var vite_config_default = defineConfig({
  plugins: [react()],
  envDir: ".",
  build: {
    outDir: "dist",
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "ui-components": [
            "./src/components/ui/Alert.tsx",
            "./src/components/ui/Badge.tsx",
            "./src/components/ui/Button.tsx",
            "./src/components/ui/Container.tsx",
            "./src/components/ui/Modal.tsx",
            "./src/components/ui/LoadingSpinner.tsx"
          ],
          "chat": [
            "./src/components/chat/ChatButton.tsx",
            "./src/components/chat/ChatHeader.tsx",
            "./src/components/chat/ChatList.tsx",
            "./src/components/chat/ChatRoom.tsx",
            "./src/components/chat/MessageInput.tsx"
          ],
          "admin": [
            "./src/pages/admin/AdminDashboardPage.tsx",
            "./src/pages/admin/AuditLogPage.tsx",
            "./src/pages/admin/UsersPage.tsx"
          ]
        }
      }
    },
    target: "esnext",
    minify: "esbuild",
    cssMinify: true,
    sourcemap: true,
    chunkSizeWarningLimit: 1e3
  },
  resolve: {
    alias: {
      "crypto": "crypto-js"
    }
  },
  optimizeDeps: {
    exclude: ["lucide-react"]
  },
  server: {
    port: 3e3,
    host: true
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvaG9tZS9wcm9qZWN0XCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvaG9tZS9wcm9qZWN0L3ZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9ob21lL3Byb2plY3Qvdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJztcbmltcG9ydCByZWFjdCBmcm9tICdAdml0ZWpzL3BsdWdpbi1yZWFjdCc7XG5cbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XG4gIHBsdWdpbnM6IFtyZWFjdCgpXSxcbiAgZW52RGlyOiAnLicsXG4gIGJ1aWxkOiB7XG4gICAgb3V0RGlyOiAnZGlzdCcsXG4gICAgcm9sbHVwT3B0aW9uczoge1xuICAgICAgb3V0cHV0OiB7XG4gICAgICAgIG1hbnVhbENodW5rczoge1xuICAgICAgICAgICdyZWFjdC12ZW5kb3InOiBbJ3JlYWN0JywgJ3JlYWN0LWRvbScsICdyZWFjdC1yb3V0ZXItZG9tJ10sXG4gICAgICAgICAgJ3VpLWNvbXBvbmVudHMnOiBbXG4gICAgICAgICAgICAnLi9zcmMvY29tcG9uZW50cy91aS9BbGVydC50c3gnLFxuICAgICAgICAgICAgJy4vc3JjL2NvbXBvbmVudHMvdWkvQmFkZ2UudHN4JyxcbiAgICAgICAgICAgICcuL3NyYy9jb21wb25lbnRzL3VpL0J1dHRvbi50c3gnLFxuICAgICAgICAgICAgJy4vc3JjL2NvbXBvbmVudHMvdWkvQ29udGFpbmVyLnRzeCcsXG4gICAgICAgICAgICAnLi9zcmMvY29tcG9uZW50cy91aS9Nb2RhbC50c3gnLFxuICAgICAgICAgICAgJy4vc3JjL2NvbXBvbmVudHMvdWkvTG9hZGluZ1NwaW5uZXIudHN4J1xuICAgICAgICAgIF0sXG4gICAgICAgICAgJ2NoYXQnOiBbXG4gICAgICAgICAgICAnLi9zcmMvY29tcG9uZW50cy9jaGF0L0NoYXRCdXR0b24udHN4JyxcbiAgICAgICAgICAgICcuL3NyYy9jb21wb25lbnRzL2NoYXQvQ2hhdEhlYWRlci50c3gnLFxuICAgICAgICAgICAgJy4vc3JjL2NvbXBvbmVudHMvY2hhdC9DaGF0TGlzdC50c3gnLFxuICAgICAgICAgICAgJy4vc3JjL2NvbXBvbmVudHMvY2hhdC9DaGF0Um9vbS50c3gnLFxuICAgICAgICAgICAgJy4vc3JjL2NvbXBvbmVudHMvY2hhdC9NZXNzYWdlSW5wdXQudHN4J1xuICAgICAgICAgIF0sXG4gICAgICAgICAgJ2FkbWluJzogW1xuICAgICAgICAgICAgJy4vc3JjL3BhZ2VzL2FkbWluL0FkbWluRGFzaGJvYXJkUGFnZS50c3gnLFxuICAgICAgICAgICAgJy4vc3JjL3BhZ2VzL2FkbWluL0F1ZGl0TG9nUGFnZS50c3gnLFxuICAgICAgICAgICAgJy4vc3JjL3BhZ2VzL2FkbWluL1VzZXJzUGFnZS50c3gnXG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSxcbiAgICB0YXJnZXQ6ICdlc25leHQnLFxuICAgIG1pbmlmeTogJ2VzYnVpbGQnLFxuICAgIGNzc01pbmlmeTogdHJ1ZSxcbiAgICBzb3VyY2VtYXA6IHRydWUsXG4gICAgY2h1bmtTaXplV2FybmluZ0xpbWl0OiAxMDAwXG4gIH0sXG4gIHJlc29sdmU6IHtcbiAgICBhbGlhczoge1xuICAgICAgJ2NyeXB0byc6ICdjcnlwdG8tanMnXG4gICAgfVxuICB9LFxuICBvcHRpbWl6ZURlcHM6IHtcbiAgICBleGNsdWRlOiBbJ2x1Y2lkZS1yZWFjdCddXG4gIH0sXG4gIHNlcnZlcjoge1xuICAgIHBvcnQ6IDMwMDAsXG4gICAgaG9zdDogdHJ1ZVxuICB9LFxufSk7Il0sCiAgIm1hcHBpbmdzIjogIjtBQUF5TixTQUFTLG9CQUFvQjtBQUN0UCxPQUFPLFdBQVc7QUFFbEIsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsU0FBUyxDQUFDLE1BQU0sQ0FBQztBQUFBLEVBQ2pCLFFBQVE7QUFBQSxFQUNSLE9BQU87QUFBQSxJQUNMLFFBQVE7QUFBQSxJQUNSLGVBQWU7QUFBQSxNQUNiLFFBQVE7QUFBQSxRQUNOLGNBQWM7QUFBQSxVQUNaLGdCQUFnQixDQUFDLFNBQVMsYUFBYSxrQkFBa0I7QUFBQSxVQUN6RCxpQkFBaUI7QUFBQSxZQUNmO0FBQUEsWUFDQTtBQUFBLFlBQ0E7QUFBQSxZQUNBO0FBQUEsWUFDQTtBQUFBLFlBQ0E7QUFBQSxVQUNGO0FBQUEsVUFDQSxRQUFRO0FBQUEsWUFDTjtBQUFBLFlBQ0E7QUFBQSxZQUNBO0FBQUEsWUFDQTtBQUFBLFlBQ0E7QUFBQSxVQUNGO0FBQUEsVUFDQSxTQUFTO0FBQUEsWUFDUDtBQUFBLFlBQ0E7QUFBQSxZQUNBO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBQ0EsUUFBUTtBQUFBLElBQ1IsUUFBUTtBQUFBLElBQ1IsV0FBVztBQUFBLElBQ1gsV0FBVztBQUFBLElBQ1gsdUJBQXVCO0FBQUEsRUFDekI7QUFBQSxFQUNBLFNBQVM7QUFBQSxJQUNQLE9BQU87QUFBQSxNQUNMLFVBQVU7QUFBQSxJQUNaO0FBQUEsRUFDRjtBQUFBLEVBQ0EsY0FBYztBQUFBLElBQ1osU0FBUyxDQUFDLGNBQWM7QUFBQSxFQUMxQjtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ04sTUFBTTtBQUFBLElBQ04sTUFBTTtBQUFBLEVBQ1I7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
