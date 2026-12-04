import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { portfolioData } from './data/portfolio.js';

export { portfolioData };

export function render(pathname = '/') {
  return renderToString(
    <StrictMode>
      <App initialPath={pathname} />
    </StrictMode>
  );
}
