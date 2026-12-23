// Run after npm run build. Uses a throwaway repository for the worktree check.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { JSDOM } from 'jsdom';
import { labelJars, prepareGallery } from './gallery.mjs';

const root = process.cwd();
const read = name => new JSDOM(fs.readFileSync('dist/' + name + '.html', 'utf8')).window.document;
const gallery = read('gallery');
const pictures = [...gallery.querySelectorAll('button[aria-haspopup="dialog"]')];
const schema = [...gallery.querySelectorAll('script[type="application/ld+json"]')]
  .map(tag => JSON.parse(tag.textContent)).find(entry => entry['@type'] === 'ImageGallery');
assert.equal(pictures.length, schema.image.length);
assert(pictures.length > 0);
for (const code of ['GP-C86F74', 'GP-8A8BE5', 'GP-75EBBD', 'GP-5FD2E2']) assert(!gallery.getElementById(code));
const round = gallery.getElementById('GP-26B129');
if (round) assert(round.textContent.includes('Round Bottle Range'));
const sample = ['before', 'GP-425916', 'middle', 'GP-7D3268', 'after'].map(code => ({ code, id: code }));
labelJars(sample);
assert.deepEqual(sample.map(p => p.title), [undefined, 'PET Jars', 'PET Jars', 'PET Jars', undefined]);
assert.equal(new Set(pictures.map(pic => pic.id)).size, pictures.length);
for (const [i, button] of pictures.entries()) {
  const image = button.querySelector('img');
  assert(image.alt && fs.existsSync('dist' + image.src));
  assert.equal(image.src, new URL(schema.image[i].thumbnailUrl).pathname);
  assert(fs.existsSync('dist' + new URL(schema.image[i].contentUrl).pathname));
}
for (const page of ['index', 'gallery', 'about', 'products']) {
  const doc = page === 'gallery' ? gallery : read(page);
  assert(doc.querySelector('header a[href="/gallery"]') && doc.querySelector('footer a[href="/gallery"]'));
  const videos = [...doc.querySelectorAll('main video')];
  assert.equal(videos.length, { index: 1, about: 1, gallery: 2, products: 0 }[page]);
  for (const video of videos) {
    assert(video.autoplay && video.loop && video.hasAttribute('muted') && video.playsInline);
    assert(video.controls && video.poster && video.querySelectorAll('source').length === 2);
  }
  if (page === 'index' || page === 'gallery') assert(doc.querySelector('svg[viewBox="0 0 460 255"]'));
  if (page === 'products') assert(doc.querySelector('a[href="/pet-caps-closures"]').textContent.includes('guide'));
}

const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'geopacks-gallery-'));
const main = path.join(fixture, 'geopacks');
const preview = path.join(fixture, 'local preview');
const git = (...args) => execFileSync('git', args, { stdio: 'pipe' });
try {
  git('init', '--quiet', main);
  git('-C', main, '-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'commit', '--allow-empty', '-qm', 'fixture');
  git('-C', main, 'worktree', 'add', '--detach', preview);
  const dir = path.join(main, 'stock images', 'Bottles images', 'New models');
  fs.mkdirSync(dir, { recursive: true });
  const original = path.resolve('stock images/geo original calco.png');
  const other = path.resolve('stock images/geo podaran.png');
  fs.copyFileSync(original, path.join(dir, 'Trial #1.PNG'));
  fs.copyFileSync(original, path.join(dir, 'duplicate.png'));
  fs.copyFileSync(other, path.join(dir, 'Trial 2.png'));
  process.chdir(preview);
  assert.equal((await prepareGallery(true)).length, 2);
  assert.equal((await prepareGallery(false)).length, 0, 'A build cannot include untracked photos from another checkout');
  const local = path.join(preview, 'stock images', 'Bottles images');
  fs.mkdirSync(local, { recursive: true });
  fs.copyFileSync(other, path.join(local, 'local.png'));
  assert.equal((await prepareGallery(true)).length, 1);
  execFileSync(process.execPath, [path.join(root, 'scripts/gallery.mjs'), '--export-bottles']);
  fs.unlinkSync(path.join(local, 'local.png'));
  assert.equal((await prepareGallery(false)).length, 1, 'Approved photo survives without the raw original');
} finally {
  process.chdir(root);
  fs.rmSync(fixture, { recursive: true, force: true });
}
console.log('Verified', pictures.length, 'gallery photos, videos, navigation, worktree discovery, deduplication and export.');
