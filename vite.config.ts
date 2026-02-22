
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import process from 'node:process';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    define: {
      'process.env': {
        // Prioritize local .env file, then host environment variables
        API_KEY: JSON.stringify(env.API_KEY || process.env.API_KEY || ''),
        GROQ_API_KEY: JSON.stringify(env.GROQ_API_KEY || process.env.GROQ_API_KEY || ''),
        NODE_ENV: JSON.stringify(mode)
      }
    },
    server: {
      port: 3000,
      open: true,
      strictPort: true
    },
    build: {
      outDir: 'dist',
      sourcemap: mode === 'development',
      minify: 'esbuild',
      terserOptions: {
        compress: {
          drop_console: mode === 'production',
          drop_debugger: true
        }
      }
    }
  };
});
