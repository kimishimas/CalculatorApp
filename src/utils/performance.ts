/**
 * Performance monitoring utilities
 * Helps track and optimize application performance
 */

/**
 * Measures the execution time of a function
 * @param fn Function to measure
 * @param label Label for the measurement
 * @returns Result of the function
 */
export function measurePerformance<T>(fn: () => T, label: string): T {
  const start = performance.now();
  const result = fn();
  const end = performance.now();
  
  if (import.meta.env.DEV) {
    console.log(`[Performance] ${label}: ${(end - start).toFixed(2)}ms`);
  }
  
  return result;
}

/**
 * Measures the execution time of an async function
 * @param fn Async function to measure
 * @param label Label for the measurement
 * @returns Promise with the result
 */
export async function measurePerformanceAsync<T>(
  fn: () => Promise<T>,
  label: string
): Promise<T> {
  const start = performance.now();
  const result = await fn();
  const end = performance.now();
  
  if (import.meta.env.DEV) {
    console.log(`[Performance] ${label}: ${(end - start).toFixed(2)}ms`);
  }
  
  return result;
}

/**
 * Debounce function to limit the rate of function execution
 * @param fn Function to debounce
 * @param delay Delay in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  
  return function (this: any, ...args: Parameters<T>) {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

/**
 * Throttle function to limit the rate of function execution
 * @param fn Function to throttle
 * @param limit Time limit in milliseconds
 * @returns Throttled function
 */
export function throttle<T extends (...args: any[]) => any>(
  fn: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false;
  
  return function (this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

/**
 * Reports web vitals metrics
 * Can be integrated with analytics services
 */
export function reportWebVitals(metric: any): void {
  if (import.meta.env.DEV) {
    console.log('[Web Vitals]', metric);
  }
  
  // Here you can send metrics to analytics service
  // Example: sendToAnalytics(metric);
}

/**
 * Checks if the browser supports a specific feature
 * @param feature Feature to check
 * @returns Boolean indicating support
 */
export function checkBrowserSupport(feature: string): boolean {
  switch (feature) {
    case 'localStorage':
      try {
        const test = '__test__';
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
      } catch {
        return false;
      }
    
    case 'serviceWorker':
      return 'serviceWorker' in navigator;
    
    case 'webWorker':
      return typeof Worker !== 'undefined';
    
    default:
      return false;
  }
}

/**
 * Gets performance metrics
 * @returns Object with performance metrics
 */
export function getPerformanceMetrics() {
  if (!window.performance) {
    return null;
  }
  
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
  
  if (!navigation) {
    return null;
  }
  
  return {
    // Page load time
    pageLoadTime: navigation.loadEventEnd - navigation.fetchStart,
    
    // DNS lookup time
    dnsTime: navigation.domainLookupEnd - navigation.domainLookupStart,
    
    // TCP connection time
    tcpTime: navigation.connectEnd - navigation.connectStart,
    
    // Time to first byte
    ttfb: navigation.responseStart - navigation.requestStart,
    
    // DOM content loaded
    domContentLoaded: navigation.domContentLoadedEventEnd - navigation.fetchStart,
    
    // DOM interactive
    domInteractive: navigation.domInteractive - navigation.fetchStart,
  };
}

/**
 * Logs performance metrics to console (development only)
 */
export function logPerformanceMetrics(): void {
  if (import.meta.env.PROD) {
    return;
  }
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      const metrics = getPerformanceMetrics();
      
      if (metrics) {
        console.group('[Performance Metrics]');
        console.table(metrics);
        console.groupEnd();
      }
    }, 0);
  });
}
