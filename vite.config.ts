import { defineConfig } from 'vite';

export default defineConfig({
  // 相对路径，便于后续用 Tauri 打包成桌面版时直接复用同一份静态资源
  base: './',
  build: {
    target: 'es2022',
    outDir: 'dist',
  },
});
