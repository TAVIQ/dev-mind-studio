// SPDX-License-Identifier: MIT
// Copyright (c) 2026 DevMind Systems
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
<<<<<<< HEAD
    if ('caches' in window) {
      void caches.delete('devmind-api-cache').catch(() => {});
    }
=======
>>>>>>> d8caaefa19b9f4773ee290933f39b7d54fab6afc
    registerSW({
      immediate: true,
      onOfflineReady() {
        console.info('DevMind Studio Service Worker active: Cache API ready for offline use.');
      },
    });
  } else {
    void navigator.serviceWorker.getRegistrations().then((regs) => {
      for (const reg of regs) {
        void reg.unregister();
      }
    });
  }
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
