import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

// Ensure any previously installed service workers are unregistered to avoid
// forced reloads or stale caches during development and troubleshooting.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((reg) => reg.unregister());
  });
}

// Request notification permission
if ('Notification' in window) {
  Notification.requestPermission();
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <App />
    <Toaster 
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: '#6F4E37',
          color: '#F4E2D8',
        },
      }}
    />
  </BrowserRouter>
);
