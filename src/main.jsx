import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { GA_MEASUREMENT_ID } from './config.js';

// Google Analytics, only when a measurement ID is set in src/config.js.
if (GA_MEASUREMENT_ID) {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID);
}

createRoot(document.getElementById('root')).render(<App />);
