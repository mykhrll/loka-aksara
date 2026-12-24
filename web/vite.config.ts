import { defineConfig } from 'vite';

export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify(process.env.npm_package_version ?? '0.1.0') },
  build: {
    // Rapier membungkus WASM kompatibilitas dalam chunk khusus yang hanya
    // diminta saat pemain mulai; ukuran itu tidak membebani entry awal.
    chunkSizeWarningLimit: 5000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('@dimforge/rapier3d')) return 'physics';
          if (id.includes('@pixiv/three-vrm')) return 'avatar';
          if (id.includes('/node_modules/three/')) return 'three';
        },
      },
    },
  },
});
