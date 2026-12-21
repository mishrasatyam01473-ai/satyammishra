import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/index.css';
import App from './App.jsx';

for (const link of document.querySelectorAll('link[data-async-font]')) {
  link.media = 'all';
}

const rootEl = document.getElementById('root');
const tree = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (rootEl && rootEl.children.length > 0) {
  hydrateRoot(rootEl, tree);
} else if (rootEl) {
  createRoot(rootEl).render(tree);
}
