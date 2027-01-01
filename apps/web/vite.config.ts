import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { tanstackRouter } from '@tanstack/router-plugin/vite';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Same port the API uses: PORT from the shell or apps/api/.env
  const { PORT = '3000' } = loadEnv(mode, '../api', 'PORT');

  return {
    resolve: {
      tsconfigPaths: true,
    },
    server: {
      proxy: {
        '/trpc': `http://localhost:${PORT}`,
      },
    },
    plugins: [
      tanstackRouter({
        target: 'react',
        autoCodeSplitting: true,
      }),
      react(),
    ],
  };
});
