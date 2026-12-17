import { defineConfig } from 'vite';
import { resolve } from 'path';
import tailwindcss from '@tailwindcss/vite';

// Dev-only: hosts like Cloudflare Pages redirect a directory URL with no
// trailing slash (/homecoming) to the canonical /homecoming/. The dev server
// does not, so add it here to keep local behaviour the same as production.
const directoryRedirect = {
  name: 'directory-redirect',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const [pathname, query = ''] = req.url.split('?');
      if (pathname === '/homecoming') {
        res.writeHead(301, { Location: '/homecoming/' + (query ? '?' + query : '') });
        return res.end();
      }
      next();
    });
  },
};

export default defineConfig({
  plugins: [
    tailwindcss(),
    directoryRedirect,
  ],
  base: '/', // Root-relative paths ensure both / and /homecoming/ load shared assets cleanly
  // This is a multi-page site, not an SPA. Without this, the dev server falls
  // back to the root index.html for any unmatched path, so /homecoming (no
  // trailing slash) would serve the wedding page instead of the homecoming one.
  appType: 'mpa',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        homecoming: resolve(__dirname, 'homecoming/index.html')
      },
      output: {
        manualChunks: {
          lucide: ['lucide']
        }
      }
    }
  }
});
