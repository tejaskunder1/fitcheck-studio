import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const serviceWorker = readFileSync(new URL('../sv.js', import.meta.url), 'utf8');
const manifest = JSON.parse(readFileSync(new URL('../manifest.webmanifest', import.meta.url), 'utf8'));

const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1])
  .filter(source => source.trim());

assert.equal(scripts.length, 2, 'Expected the app script and service-worker registration script');
scripts.forEach((source, index) => {
  assert.doesNotThrow(() => new Function(source), `Inline script ${index + 1} must parse`);
});

assert.equal(manifest.display, 'standalone', 'PWA should use standalone display');
assert.equal(manifest.start_url, './', 'PWA start URL should remain relative');
assert.equal(manifest.scope, './', 'PWA scope should remain relative');
assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0, 'PWA icon is required');
assert.ok(existsSync(new URL('../icon.svg', import.meta.url)), 'Manifest icon file must exist');

assert.match(serviceWorker, /CACHE_NAME\s*=\s*["']fitcheck-studio-v\d+["']/, 'Service-worker cache must be versioned');
assert.match(serviceWorker, /self\.skipWaiting\(\)/, 'New worker should activate promptly');
assert.match(serviceWorker, /self\.clients\.claim\(\)/, 'New worker should claim app clients');
assert.doesNotThrow(
  () => new Function('self', 'caches', 'fetch', 'URL', serviceWorker),
  'Service worker must parse'
);

assert.ok(html.includes("const KEY='fitcheck_studio_v2'"), 'Existing wardrobe storage key must not change');
assert.ok(html.includes('serviceWorker.register("./sv.js")'), 'App must register sv.js');
assert.ok(html.includes(':focus-visible'), 'Keyboard focus styles are required');
assert.ok(html.includes('prefers-reduced-motion'), 'Reduced-motion support is required');

if (process.env.FITCHECK_EDITION === 'personal') {
  assert.match(html, /class="creator-signature"/, 'Personal edition must retain its signature');
}
if (process.env.FITCHECK_EDITION === 'public') {
  assert.doesNotMatch(html, /<div class="creator-signature"/, 'Public edition must not show the personal signature');
}

console.log('FitCheck validation passed: scripts, PWA files, cache version, storage key and accessibility checks.');
