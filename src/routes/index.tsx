import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { lazy, Suspense } from 'react';
import { LoadingState } from '../components/ui/LoadingState';

const HomePage = lazy(() => import('../pages/HomePage'));
const BrowsePage = lazy(() => import('../pages/BrowsePage'));
const ServicesPage = lazy(() => import('../pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const AboutPage = lazy(() => import('../pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('../pages/ContactPage').then(m => ({ default: m.ContactPage })));
const SettingsPage = lazy(() => import('../pages/SettingsPage').then(m => ({ default: m.SettingsPage })));
const AuthPage = lazy(() => import('../pages/AuthPage'));
const CarDetailsPage = lazy(() => import('../pages/CarDetailsPage'));
const ListCarPage = lazy(() => import('../pages/ListCarPage'));
const EditCarPage = lazy(() => import('../pages/EditCarPage'));
const CustomerDashboardPage = lazy(() => import('../pages/CustomerDashboardPage'));
const AdminLayout = lazy(() => import('../components/admin/AdminLayout').then(m => ({ default: m.AdminLayout })));
const AdminDashboardPage = lazy(() => import('../pages/admin/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));
const UsersPage = lazy(() => import('../pages/admin/UsersPage').then(m => ({ default: m.UsersPage })));
const AuditLogPage = lazy(() => import('../pages/admin/AuditLogPage').then(m => ({ default: m.AuditLogPage })));
const FavoritesPage = lazy(() => import('../pages/FavoritesPage'));
const PrivacyPolicyPage = lazy(() => import('../pages/PrivacyPolicyPage').then(m => ({ default: m.PrivacyPolicyPage })));
const withSuspense = (Component: React.ComponentType) => {
  return (
    <Suspense fallback={<LoadingState />}>
      <Component />
    </Suspense>
  );
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: withSuspense(HomePage),
      },
      {
        path: 'browse',
        element: withSuspense(BrowsePage),
      },
      {
        path: 'services',
        element: withSuspense(ServicesPage),
      },
      {
        path: 'about',
        element: withSuspense(AboutPage),
      },
      {
        path: 'contact',
        element: withSuspense(ContactPage),
      },
      {
        path: 'auth',
        element: withSuspense(AuthPage),
      },
      {
        path: 'cars/:id',
        element: withSuspense(CarDetailsPage),
      },
      {
        path: 'dashboard',
        element: withSuspense(CustomerDashboardPage),
      },
      {
        path: 'list-car',
        element: withSuspense(ListCarPage),
      },
      {
        path: 'edit-car/:id',
        element: withSuspense(EditCarPage),
      },
      {
        path: 'favorites',
        element: withSuspense(FavoritesPage),
      },
      {
        path: 'settings',
        element: withSuspense(SettingsPage),
      },
      {
        path: 'privacy',
        element: withSuspense(PrivacyPolicyPage),
      },
      {
        path: 'admin',
        element: withSuspense(AdminLayout),
        children: [
          {
            index: true,
            element: withSuspense(AdminDashboardPage),
          },
          {
            path: 'users',
            element: withSuspense(UsersPage),
          },
          {
            path: 'audit-log',
            element: withSuspense(AuditLogPage),
          }
        ]
      },
    ],
  },
], {
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true
  }
});