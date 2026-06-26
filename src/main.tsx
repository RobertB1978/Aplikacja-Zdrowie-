import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { registerSW } from 'virtual:pwa-register';

const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    // Kiedy zjawi się nowa wersja z serwera, natychmiast aplikujemy
    // aktualizację z Service Workera.
    updateSW(true);
  },
  onOfflineReady() {
    console.log('Aplikacja gotowa do pracy offline');
  },
});

// Dodatkowo kiedy service worker przejmie kontrolę
// lub nastąpi jego wymiana, przeładuj okno aby pokazać nowe widoki
let refreshing = false;
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });

  // Cykliczne sprawdzanie aktualizacji co minutę,
  // jeśli użytkownik ma otwartą aplikację przez dłuższy czas.
  navigator.serviceWorker.ready.then((registration) => {
    setInterval(() => {
      registration.update();
    }, 60 * 1000);
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
