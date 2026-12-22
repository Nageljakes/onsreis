import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/nunito-sans';
import './index.css';
import App from './App';
import { SettingsProvider } from './state/SettingsContext';
import { registerSW } from 'virtual:pwa-register';

// Service worker: precaches the whole app so it opens with no signal (clinic waiting rooms!).
if ('serviceWorker' in navigator) {
  registerSW({
    immediate: true,
    onOfflineReady() {
      window.dispatchEvent(new CustomEvent('sunbloom:offline-ready'));
    },
    onNeedRefresh() {
      window.dispatchEvent(new CustomEvent('sunbloom:update-ready'));
    },
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SettingsProvider>
      <App />
    </SettingsProvider>
  </StrictMode>,
);
