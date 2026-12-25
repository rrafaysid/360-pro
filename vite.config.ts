import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import 'vite-react-ssg';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@shared': path.resolve(__dirname, 'shared'),
    },
  },
  ssr: {
    noExternal: ['framer-motion'],
  },
  ssgOptions: {
    script: 'defer',
    dirStyle: 'nested',
    formatting: 'none',
    beastiesOptions: false,
    includedRoutes(paths) {
      // Exclude catch-all from static file generation; 404.html is handled separately
      return paths.filter((p) => !p.includes('*'));
    },
    onPageRendered(route, html) {
      if (route === '/') {
        // If Apache .htaccess serves root index.html as a fallback for an unknown path (e.g. 404),
        // clear SSR hydration state before the deferred client bundle runs so React renders cleanly.
        return html.replace(
          '</body>',
          '<script>if(window.location.pathname!=="/"){var r=document.getElementById("root");if(r){r.removeAttribute("data-server-rendered");r.innerHTML="";}}</script></body>',
        );
      }
      return html;
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('@tsparticles')) return 'vendor-particles';
          if (id.includes('swiper')) return 'vendor-swiper';
          if (id.includes('framer-motion')) return 'vendor-motion';
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/react-router')
          ) {
            return 'vendor-react';
          }
          if (
            id.includes('react-hook-form') ||
            id.includes('node_modules/zod') ||
            id.includes('@emailjs')
          ) {
            return 'vendor-forms';
          }
          return undefined;
        },
      },
    },
  },
});
