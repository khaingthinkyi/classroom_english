import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Allow ngrok tunnel addresses, so the app can be shared with `ngrok http <port>`.
const allowedHosts = ['.ngrok-free.app', '.ngrok-free.dev', '.ngrok.app', '.ngrok.dev', '.ngrok.io'];

export default defineConfig({
  plugins: [react()],
  server: { allowedHosts },
  preview: { allowedHosts },
});
