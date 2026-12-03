import { createRoot } from 'react-dom/client'
import { NotificationProvider } from './features/shared/core/notifications/NotificationContext';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { store } from './config/config';
import { StrictMode } from 'react'
import { Toaster } from './features/shared/components/Toaster';
import { AppInitializer } from './features/shared/core/initializer/AppInitializer';
import { isForbiddenError } from './features/shared/domain/errors/errors';
import './index.css'
import AppRouter from './router';

const MAX_QUERY_RETRIES = 3;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => !isForbiddenError(error) && failureCount < MAX_QUERY_RETRIES,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NotificationProvider container={<Toaster />}>
      <QueryClientProvider client={queryClient}>
        <Provider store={store}>
          <AppInitializer>
            <AppRouter />
          </AppInitializer>
        </Provider>
      </QueryClientProvider>
    </NotificationProvider>
  </StrictMode>,
)
