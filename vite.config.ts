import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createCrewApiMiddleware } from './server/crewStore.mjs';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'motion-mystery-crew-api',
      configureServer(server) {
        server.middlewares.use(createCrewApiMiddleware());
      },
      configurePreviewServer(server) {
        server.middlewares.use(createCrewApiMiddleware());
      },
    },
  ],
});
