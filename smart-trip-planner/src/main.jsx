import * as React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { TripProvider } from './context/TripProvider.jsx';
import './styles.css';

const root = createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <TripProvider>
      <App />
    </TripProvider>
  </React.StrictMode>
);

if (import.meta.env.DEV) {
  import('./mocks/browser.js')
    .then(({ worker }) => worker.start({ onUnhandledRequest: 'bypass' }))
    .catch((error) => {
      console.error('Mock Service Worker could not start:', error);
    });
}
