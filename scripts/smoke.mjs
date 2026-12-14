// Renders every route to static HTML (server-side, via Vite) and checks for content.
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { default: App } = await server.ssrLoadModule('/src/App.jsx');
const { default: site } = await server.ssrLoadModule('/src/site.js');
let failed = 0;
for (const p of [...site.pages.map((x) => x.path), '/does-not-exist']) {
  const html = renderToString(React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(App)));
  const ok = html.length > 1000 && html.includes('<main') && html.includes('<footer');
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${p}  (${html.length} bytes)`);
  if (!ok) failed++;
}
await server.close();
process.exit(failed ? 1 : 0);
