import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      target: 'esnext',
      minify: 'esbuild' as const,
      cssCodeSplit: true,
      sourcemap: false,
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks(id) {
            const normalized = id.replace(/\\/g, '/');
            if (normalized.includes('node_modules')) {
              if (normalized.includes('react') || normalized.includes('react-dom')) {
                return 'vendor-react';
              }
              if (normalized.includes('lucide-react')) {
                return 'vendor-icons';
              }
              if (normalized.includes('/gsap/')) {
                return 'vendor-gsap';
              }
            }
            if (normalized.includes('src/data/generated/packages')) {
              return 'data-packages';
            }
            if (normalized.includes('src/data/generated/guides')) {
              return 'data-guides';
            }
            if (normalized.includes('src/data/generated/destinations')) {
              return 'data-destinations';
            }
          },
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
