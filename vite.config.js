import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const cacheStaticMediaPlugin = () => ({
  name: 'cache-static-media',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url && (req.url.startsWith('/assets/') || req.url.startsWith('/data/'))) {
        res.setHeader('Cache-Control', 'public, max-age=300');
      }
      next();
    });
  },
});

export default defineConfig({
  plugins: [react(), cacheStaticMediaPlugin()],
  server: {
    port: 5173,
    host: true
  }
})
