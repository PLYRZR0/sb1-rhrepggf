import { supabase } from '../supabase';

interface PerformanceMetric {
  name: string;
  value: number;
  path: string;
}

export async function trackPerformance(metric: PerformanceMetric) {
  try {
    await supabase.from('performance_metrics').insert({
      metric_name: metric.name,
      value: metric.value,
      path: metric.path,
      user_agent: navigator.userAgent
    });
  } catch (error) {
    console.error('Failed to track performance metric:', error);
  }
}

export function measurePageLoad() {
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
  
  trackPerformance({
    name: 'page_load',
    value: navigation.loadEventEnd - navigation.startTime,
    path: window.location.pathname
  });
}

export function measureFirstContentfulPaint() {
  const paint = performance.getEntriesByType('paint')
    .find(entry => entry.name === 'first-contentful-paint');

  if (paint) {
    trackPerformance({
      name: 'first_contentful_paint',
      value: paint.startTime,
      path: window.location.pathname
    });
  }
}

export function measureLargestContentfulPaint() {
  new PerformanceObserver((entryList) => {
    const entries = entryList.getEntries();
    const lastEntry = entries[entries.length - 1];
    
    trackPerformance({
      name: 'largest_contentful_paint',
      value: lastEntry.startTime,
      path: window.location.pathname
    });
  }).observe({ entryTypes: ['largest-contentful-paint'] });
}

export function measureFirstInputDelay() {
  new PerformanceObserver((entryList) => {
    const firstInput = entryList.getEntries()[0];
    
    trackPerformance({
      name: 'first_input_delay',
      value: firstInput.processingStart - firstInput.startTime,
      path: window.location.pathname
    });
  }).observe({ entryTypes: ['first-input'] });
}

export function initializePerformanceTracking() {
  measurePageLoad();
  measureFirstContentfulPaint();
  measureLargestContentfulPaint();
  measureFirstInputDelay();
}