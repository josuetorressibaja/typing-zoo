/// <reference types="vitest/config" />
import { access, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { deflateSync } from 'node:zlib';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { SPRITE_SOURCES, isValidSpritePayload, writeSpriteToSource } from './src/utils/spriteSource';
import { spriteToPng, versionPaths } from './src/utils/spritePng';

/**
 * Dev-only endpoint behind the sprite editor's "Save to the game" button. It rewrites the
 * sprite inside its .tsx file, and Vite's hot reload shows the change in the game at once.
 * It also keeps pictures in sprites/<group>/: <id>.png is the original (written once, from the
 * version the game had before its first save) and every save that changes the drawing adds a
 * dated <id>.<date>.png; saving the same drawing again adds nothing.
 * It only exists while `npm run dev` runs, never in the production build.
 */
const deflate = (data: Uint8Array) => deflateSync(data, { level: 9 });

function spriteSavePlugin(): Plugin {
  return {
    name: 'typing-zoo-sprite-save',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__sprites/save', (req, res) => {
        const reply = (status: number, body: object) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(body));
        };
        if (req.method !== 'POST') return reply(405, { error: 'POST only' });

        let raw = '';
        req.on('data', (chunk) => (raw += chunk));
        req.on('end', async () => {
          try {
            const payload: unknown = JSON.parse(raw);
            if (!isValidSpritePayload(payload)) return reply(400, { error: 'Invalid sprite' });
            const { file, exportName } = SPRITE_SOURCES[payload.group];
            const path = resolve(server.config.root, file);
            const source = await readFile(path, 'utf8');
            await writeFile(path, writeSpriteToSource(source, exportName, payload.id, payload.palette, payload.rows));

            const paths = versionPaths(payload.group, payload.id, new Date());
            const root = server.config.root;
            const exists = (p: string) => access(resolve(root, p)).then(() => true, () => false);
            await mkdir(dirname(resolve(root, paths.version)), { recursive: true });
            const original = (payload as { original?: { palette?: unknown; rows?: unknown } }).original;
            if (
              !(await exists(paths.original)) &&
              original &&
              typeof original.palette === 'object' &&
              Array.isArray(original.rows) &&
              original.rows.every((r) => typeof r === 'string')
            ) {
              await writeFile(resolve(root, paths.original), spriteToPng(original.palette as Record<string, string>, original.rows as string[], undefined, deflate));
            }
            // Only keep a new version when it differs from the newest picture already there
            const png = spriteToPng(payload.palette, payload.rows, undefined, deflate);
            const folder = dirname(resolve(root, paths.version));
            const versions = (await readdir(folder)).filter((f) => f.startsWith(`${payload.id}.`) && f !== `${payload.id}.png`).sort();
            const newest = versions.length ? versions[versions.length - 1] : `${payload.id}.png`;
            const previous = await readFile(resolve(folder, newest)).catch(() => null);
            const same = previous !== null && Buffer.compare(previous, Buffer.from(png)) === 0;
            if (!same) await writeFile(resolve(root, paths.version), png);
            reply(200, { file, version: same ? null : paths.version });
          } catch (err) {
            reply(500, { error: err instanceof Error ? err.message : String(err) });
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), spriteSavePlugin()],
  build: {
    rollupOptions: {
      // The computer game at /, the phone one at /mobile/ and the privacy page, each loading only its own code
      input: {
        main: resolve(__dirname, 'index.html'),
        mobile: resolve(__dirname, 'mobile/index.html'),
        privacy: resolve(__dirname, 'privacy/index.html'),
      },
    },
  },
  test: {
    // jsdom gives the tests window, localStorage and document, like the browser.
    environment: 'jsdom',
    include: ['src/**/*.test.ts'],
    // Newer Node versions have their own global localStorage, which hides jsdom's.
    poolOptions: {
      forks: { execArgv: ['--no-experimental-webstorage'] },
    },
  },
});
