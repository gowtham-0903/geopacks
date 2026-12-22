import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { prepareGallery } from './scripts/gallery.mjs';

export default defineConfig(async ({ command }) => {
  const photos = await prepareGallery(command === 'serve');
  const moduleName = 'virtual:geopacks-photos';
  return {
    plugins: [
      react(),
      {
        name: 'geopacks-photos',
        resolveId(id) { if (id === moduleName) return '\0' + id; },
        load(id) {
          if (id === '\0' + moduleName) return 'export default ' + JSON.stringify(photos);
        },
      },
    ],
  };
});
