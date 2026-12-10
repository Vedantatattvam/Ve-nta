import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    base: '/',
    publicDir: 'public',
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'favicon.ico',
          'favicon.svg',
          'apple-touch-icon.png',
          'logo.png',
        ],
        manifest: {
          id: '/',
          name: 'vedāntatattvaṁ – Vedānta Texts & Philosophy Research',
          short_name: 'Vedānta',
          description:
            'Explore primary Vedānta scriptures, Sanskrit bhāṣyas, multi-script Indic typography, and cross-school analysis on vedāntatattvaṁ.',
          theme_color: '#8c6011',
          background_color: '#FAF5ED',
          display: 'standalone',
          start_url: '/',
          scope: '/',
          orientation: 'any',
          categories: ['education', 'books', 'reference'],
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          mode: 'development',
          sourcemap: false,
          disableDevLogs: true,
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          maximumFileSizeToCacheInBytes: 15 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
          globIgnores: ['**/assets/aistudio/**'],
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api\//, /^\/oai(?:\/|$)/],
          runtimeCaching: [
            {
              urlPattern: /\/assets\/corpus\/.*\.txt$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'vedanta-corpus-cache',
                expiration: {
                  maxEntries: 120,
                  maxAgeSeconds: 60 * 60 * 24 * 90, // 90 days
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 60,
                  maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR & dev WebSocket are disabled in AI Studio preview.
      hmr: false,
      ws: false,
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    build: {
      sourcemap: false,
      minify: 'esbuild',
      chunkSizeWarningLimit: 3500,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('/firebase/') || id.includes('/@firebase/')) {
                return 'vendor-firebase';
              }
              if (id.includes('/recharts/') || id.includes('/d3')) {
                return 'vendor-charts';
              }
              if (id.includes('/jspdf/') || id.includes('/html2canvas/')) {
                return 'vendor-pdf';
              }
              if (id.includes('/lucide-react/')) {
                return 'vendor-icons';
              }
              if (
                id.includes('/react-markdown/') ||
                id.includes('/remark') ||
                id.includes('/rehype') ||
                id.includes('/unified/') ||
                id.includes('/micromark')
              ) {
                return 'vendor-markdown';
              }
              return 'vendor-core';
            }

            if (id.includes('/src/glossaryEntriesGenerated')) {
              return 'data-glossary';
            }
            if (id.includes('/src/swaminarayanUpanishadBhashyamData')) {
              return 'data-swaminarayan';
            }
            if (id.includes('/src/sribhasya')) {
              return 'data-sribhasya';
            }
            if (id.includes('/src/advaitasiddhi')) {
              return 'data-advaitasiddhi';
            }
            if (id.includes('/src/brhadaranyaka')) {
              return 'data-brhadaranyaka';
            }
            if (id.includes('/src/chandogya')) {
              return 'data-chandogya';
            }
            if (id.includes('/src/taittiriya')) {
              return 'data-taittiriya';
            }
            if (
              id.includes('/src/pancadasi') ||
              id.includes('/src/naiskarmyasiddhi') ||
              id.includes('/src/jivanmuktiviveka')
            ) {
              return 'data-pancadasi';
            }
            if (
              id.includes('/src/aitareya') ||
              id.includes('/src/isopanisad') ||
              id.includes('/src/katha') ||
              id.includes('/src/kenopanisad') ||
              id.includes('/src/mandukya') ||
              id.includes('/src/mundaka') ||
              id.includes('/src/prasna') ||
              id.includes('/src/acamanopanisad')
            ) {
              return 'data-upanishads';
            }
            if (/\/src\/[a-zA-Z0-9]+Data\.ts$/.test(id)) {
              return 'data-prakarana';
            }
          },
        },
      },
    },
  };
});
