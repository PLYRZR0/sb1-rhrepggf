// Preload routes on hover/focus
export function preloadRoute(path: string) {
  const routes = {
    '/': () => import('../pages/HomePage'),
    '/browse': () => import('../pages/BrowsePage'),
    '/how-it-works': () => import('../pages/HowItWorksPage'),
    '/auth': () => import('../pages/AuthPage'),
    '/list-car': () => import('../pages/ListCarPage'),
    '/cars': () => import('../pages/CarDetailsPage'),
    '/dashboard': () => import('../pages/CustomerDashboardPage'),
    '/favorites': () => import('../pages/FavoritesPage'),
    '/chat': () => import('../pages/ChatPage'),
    '/edit-car': () => import('../pages/EditCarPage'),
    '/admin': () => import('../components/admin/AdminLayout'),
  };

  const route = routes[path as keyof typeof routes];
  if (route) {
    route();
  }
}