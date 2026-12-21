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
    rolldownOptions: {
      output: {
        preserveModules: true,
      },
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
