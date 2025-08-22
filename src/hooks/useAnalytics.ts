import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../lib/auth/hooks';
import { trackPageView, trackEvent } from '../lib/analytics/tracker';
import { initializePerformanceTracking } from '../lib/analytics/performance';

export function useAnalytics() {
  const location = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    // Track page views
    trackPageView({
      path: location.pathname,
      title: document.title,
      referrer: document.referrer,
      userId: user?.id
    });

    // Initialize performance tracking
    initializePerformanceTracking();
  }, [location.pathname, user?.id]);

  return {
    trackEvent: (name: string, properties?: Record<string, any>) => {
      trackEvent({
        name,
        properties,
        userId: user?.id
      });
    }
  };
}