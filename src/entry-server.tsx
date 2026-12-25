import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export function render(url = '/') {
  return renderToString(
    <StrictMode>
      <App initialUrl={url} />
    </StrictMode>,
  );
}
