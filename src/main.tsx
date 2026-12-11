import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import { App } from './App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root was not found in index.html');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Fade out the pre-mount loader once React has rendered.
const loader = document.getElementById('app-loader');
if (loader) {
  requestAnimationFrame(() => {
    loader.setAttribute('data-hidden', 'true');
    window.setTimeout(() => loader.remove(), 450);
  });
}
