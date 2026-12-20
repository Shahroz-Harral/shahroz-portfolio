import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const cfAnalyticsToken = env.VITE_CF_ANALYTICS_TOKEN?.trim();

  return {
    plugins: [
      react(),
      {
        name: 'clean-mpa-urls-dev',
        configureServer(server) {
          server.middlewares.use((req, _res, next) => {
            const url = req.url?.split('?')[0] || '';
            if (url === '/blog' || /^\/blog\/[^.]+$/.test(url)) {
              req.url = '/blog.html';
            } else if (url === '/services' || /^\/services\/[^.]+$/.test(url)) {
              req.url = '/services.html';
            }
            next();
          });
        },
        configurePreviewServer(server) {
          server.middlewares.use((req, _res, next) => {
            const url = (req.url?.split('?')[0] || '').replace(/\/+$/, '');
            if (url === '/blog') {
              req.url = '/blog.html';
            } else if (/^\/blog\/[^/.]+$/.test(url)) {
              req.url = `${url}/index.html`;
            } else if (url === '/services') {
              req.url = '/services.html';
            } else if (/^\/services\/[^/.]+$/.test(url)) {
              req.url = `${url}/index.html`;
            }
            next();
          });
        },
      },
      {
        name: 'cloudflare-web-analytics',
        transformIndexHtml(html) {
          if (!cfAnalyticsToken) return html;
          const beaconConfig = JSON.stringify({ token: cfAnalyticsToken });
          return {
            html,
            tags: [
              {
                tag: 'script',
                attrs: {
                  defer: true,
                  src: 'https://static.cloudflareinsights.com/beacon.min.js',
                  'data-cf-beacon': beaconConfig,
                },
                injectTo: 'body',
              },
            ],
          };
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
          services: resolve(__dirname, 'services.html'),
          blog: resolve(__dirname, 'blog.html'),
          contact: resolve(__dirname, 'contact.html'),
        },
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/three')) {
              return 'vendor-three';
            }
            if (id.includes('node_modules/lenis')) {
              return 'vendor-lenis';
            }
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'vendor-react';
            }
          },
        },
      },
    },
    server: {
      port: 5173,
      open: false,
    },
  };
});
