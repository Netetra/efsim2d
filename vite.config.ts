import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import comlink from "vite-plugin-comlink"
import { visualizer } from "rollup-plugin-visualizer";
import { defineConfig } from "vite";
import fs from 'node:fs';
import path from 'node:path';

const coi_src = path.resolve(import.meta.dirname, 'node_modules/coi-serviceworker/coi-serviceworker.js');

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  devtools: {
    apply: "serve",
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'deckgl', test: /node_modules[\\/]@(deck\.gl|luma\.gl|loaders\.gl|math\.gl|probe\.gl)[\\/]|mjolnir/ },
            { name: 'chakra', test: /node_modules[\\/]@(chakra-ui|ark-ui|zag-js|emotion)[\\/]/ },
            { name: 'vendor', test: /node_modules/ },
          ],
        },
      }
    }
  },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    comlink(),
    visualizer(),
    {
      name: 'coi-serviceworker',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/coi-serviceworker.js') {
            res.setHeader('Content-Type', 'application/javascript');
            res.end(fs.readFileSync(coi_src));
            return;
          }
          next();
        });
      },
      closeBundle() {
        const destDir = path.resolve(import.meta.dirname, 'dist');
        if (fs.existsSync(destDir)) {
          fs.copyFileSync(coi_src, path.join(destDir, 'coi-serviceworker.js'));
        }
      },
    },
  ],
});
