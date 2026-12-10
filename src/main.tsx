import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { BharatiyaLipiProvider } from './context/BharatiyaLipiContext.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { AuthProofreadProvider } from './context/AuthProofreadContext.tsx';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import { registerSW } from 'virtual:pwa-register';
import { initOfflineAutoSync, runOfflineSync } from './utils/offlineSyncManager';

if (typeof window !== 'undefined') {
  initOfflineAutoSync();
  if ('serviceWorker' in navigator) {
    registerSW({
      immediate: true,
      onRegisteredSW(_swUrl, registration) {
        if (registration) {
          window.addEventListener('online', () => {
            void registration.update();
          });
        }
        void runOfflineSync();
      },
    });
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <ThemeProvider>
        <BharatiyaLipiProvider>
          <AuthProofreadProvider>
            <App />
          </AuthProofreadProvider>
        </BharatiyaLipiProvider>
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>,
);


