import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register PWA Service Worker for instant mobile installability & offline support
registerSW({
  immediate: true,
});

createRoot(document.getElementById('root')!).render(<App />);
