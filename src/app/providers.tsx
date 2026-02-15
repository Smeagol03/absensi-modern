import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { useEffect, useState } from 'react';
import { Toaster } from '@/shared/ui/toaster';
import { useOnlineStatus } from '@/shared/hooks/useOnlineStatus';
import { SyncService } from './services/sync.service';

// Configure TanStack Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export function Providers() {
  const [isPWAReady, setIsPWAReady] = useState(false);
  const isOnline = useOnlineStatus();

  useEffect(() => {
    registerPWAServiceWorker();
  }, []);

  useEffect(() => {
    // Auto-sync when coming online
    if (isOnline && isPWAReady) {
      SyncService.syncAll();
    }
  }, [isOnline, isPWAReady]);

  async function registerPWAServiceWorker() {
    if ('serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.register(
          '/sw.js',
          { type: 'module' }
        );
        console.log('Service Worker registered:', registration);
        setIsPWAReady(true);
      } catch (error) {
        console.error('Service Worker registration failed:', error);
        setIsPWAReady(false);
      }
    }
  }

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools buttonPosition="bottom-right" initialIsOpen={false} />
      <Toaster />
      {/* Network status indicator */}
      <div className="fixed bottom-4 right-4 z-50">
        {!isOnline && (
          <div className="bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-lg text-sm">
            <span className="mr-2">⚠️</span>
            Anda offline. Sinkronisasi akan otomatis saat online kembali.
          </div>
        )}
      </div>
    </QueryClientProvider>
  );
}
