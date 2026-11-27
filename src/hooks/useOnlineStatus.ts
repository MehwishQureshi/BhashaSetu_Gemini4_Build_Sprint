/**
 * File: src/hooks/useOnlineStatus.ts
 * Responsibility: Tracks browser network connectivity changes so BhashaSetu can inform
 * citizens gracefully when browsing offline with cached scheme data.
 * Feature: Offline-Friendly PWA Support.
 * Dependencies: React.
 */

import { useEffect, useState } from 'react';

/**
 * Returns live boolean indicating whether the browser currently has network connectivity.
 */
export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
