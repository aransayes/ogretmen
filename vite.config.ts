import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'sync-gh-pages-bundle',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distAssets = path.resolve(__dirname, 'dist/assets');
          const ghDir = path.resolve(__dirname, 'gh-pages');
          if (!fs.existsSync(distAssets)) {
            return;
          }
          const files = fs.readdirSync(distAssets);
          const jsFile = files.find((f) => f.endsWith('.js'));
          const cssFile = files.find((f) => f.endsWith('.css'));
          fs.mkdirSync(ghDir, {recursive: true});
          if (jsFile) {
            const rawJs = fs.readFileSync(path.join(distAssets, jsFile), 'utf8');
            fs.writeFileSync(path.join(ghDir, 'app.js'), `(()=>{\n${rawJs}\n})();\n`, 'utf8');
          }
          if (cssFile) {
            fs.copyFileSync(path.join(distAssets, cssFile), path.join(ghDir, 'app.css'));
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
