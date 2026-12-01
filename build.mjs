import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'esbuild';

const pins = {
  glide: [resolve(process.env.GLIDE_SOURCE ?? 'vendor/glide'), '0ca262c6687aa6843f2d3fa28c5d7cb912a31b4e'],
  ephemeral: [resolve(process.env.EPHEMERAL_UI_SOURCE ?? 'vendor/ephemeral-ui'), 'fa96821bc730c953b2e5af6a986e926193b2b853'],
};
for (const [dir, sha] of Object.values(pins)) {
  const git = (...args) => execFileSync('git', ['-C', dir, ...args], {encoding: 'utf8'}).trim();
  if (git('rev-parse', 'HEAD') !== sha || git('status', '--porcelain')) throw Error(`Expected clean upstream ${sha}`);
}
const root = pins.ephemeral[0];
if (!readFileSync('LICENSE').equals(readFileSync(`${root}/LICENSE`))) throw Error('Ephemeral UI license differs from LICENSE');
const css = readFileSync(`${root}/src/styles.css`, 'utf8');
const config = {
  bundle: true, format: 'esm',
  nodePaths: [`${process.cwd()}/node_modules`],
  alias: { 'glide-static': `${pins.glide[0]}/frontend/openui/openui-generation/src/static-program.mjs`, 'ephemeral-shell': `${root}/src/js/shell.js` },
  define: { APP_CSS: JSON.stringify(css), 'process.env.NODE_ENV': '"production"', 'process.env.OPENUI_TELEMETRY_DISABLED': '"1"', Buffer: 'browserBuffer' },
  banner: {js: 'const browserBuffer = {byteLength: value => new TextEncoder().encode(value).length};'},
  plugins: [{ name: 'glide-browser-sha256', setup(b) {
    b.onResolve({ filter: /^node:crypto$/ }, () => ({ path: 'crypto', namespace: 'glide-browser-sha256' }));
    b.onLoad({ filter: /.*/, namespace: 'glide-browser-sha256' }, () => ({resolveDir: process.cwd(), contents: `
      import { sha256 } from '@noble/hashes/sha256';
      import { bytesToHex } from '@noble/hashes/utils';
      export function createHash(algorithm) {
        if (algorithm !== 'sha256') throw Error('Only SHA-256 is supported');
        const hash = sha256.create();
        return { update(value) { hash.update(value); return this; }, digest(format) {
          if (format !== 'hex') throw Error('Only hex is supported');
          return bytesToHex(hash.digest());
        } };
      }
    `}));
  } }],
};
await build({ ...config, entryPoints: ['card.mjs'], outfile: 'demo.js' });
const desktop = await build({ ...config, minify: true, write: false, legalComments: 'inline', entryPoints: ['desktop-entry.mjs'], outfile: 'desktop/plugin.js', external: ['@hermes/plugin-sdk', 'react', 'react/*'] });
const licenses = [
  ['Ephemeral UI (GPL-3.0)', `${root}/LICENSE`],
  ['Glide', `${pins.glide[0]}/LICENSE`],
  ...['@openuidev/lang-core', '@noble/hashes', 'zod'].map(name => [name, `node_modules/${name}/LICENSE`]),
].map(([name, path]) => `${name}\n\n${readFileSync(path, 'utf8').trim()}\n`).join('\n---\n\n');
const files = [...desktop.outputFiles.map(file => [file.path, file.contents]), ['desktop/THIRD-PARTY-LICENSES.txt', Buffer.from(licenses)]];
if (process.argv.includes('--check')) {
  for (const [path, bytes] of files) {
    if (!readFileSync(path).equals(bytes)) throw Error(`Stale Desktop distribution: ${path}`);
  }
} else {
  mkdirSync('desktop', { recursive: true });
  for (const [path, bytes] of files) writeFileSync(path, bytes);
}