import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    __deferredPWAPrompt?: Event | null;
  }
}

// Capture beforeinstallprompt early before React mounts
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.__deferredPWAPrompt = e;
});

registerSW({ immediate: true });

createRoot(document.getElementById('root')!).render(<App />);
