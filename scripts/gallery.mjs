import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const folder = 'stock images/Bottles images';
const output = 'public/pack-gallery';
const approved = 'gallery-approved';
const formats = /\.(jpe?g|jfif|png|webp|avif|tiff?|gif|heic|heif)$/i;
const production = [
  ['geo original calco.png', 'Round Bottle Range', 'Four clear round PET bottles in graduated sizes'],
  ['geo podaran 300 ml.png', '300 ml Round Juice Bottle', 'Clear 300 ml round PET juice bottle with a ribbed grip and rounded shoulder'],
  ['geo oil square bottles.png', 'Oil bottle pair', 'Two sizes of clear square PET oil bottles'],
  ['geo podaran.png', 'Round Juice Bottle', 'Clear round PET juice bottle with a ribbed shoulder'],
  ['geo original square bottles.png', 'Square bottle profiles', 'Two clear square bottles with horizontal grip ribs'],
];

// A separate Git worktree has no copy of the ignored folder on the owner's PC.
// In dev only, look in the primary checkout of this same repository.
export function findBottleFolder(dev) {
  if (!dev || existsSync(folder)) return folder;
  try {
    const common = execFileSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (path.basename(common) === '.git') return path.join(path.dirname(common), folder);
  } catch { /* A source archive or build sandbox may not have Git. */ }
  return folder;
}

async function photosIn(dir) {
  if (!existsSync(dir)) return [];
  const files = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.isSymbolicLink()) continue;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await photosIn(file));
    else if (entry.isFile() && formats.test(entry.name)) files.push(file);
    else if (entry.isFile() && entry.name !== 'jars.json' && !/^(Thumbs.db|desktop.ini)$/i.test(entry.name)) console.warn('[gallery] Skipping unsupported file:', file);
  }
  return files.sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
}

async function optimise(data, file, id) {
  const src = '/pack-gallery/' + id + '.webp';
  const thumb = '/pack-gallery/' + id + '-small.webp';
  if (!existsSync('public' + src) || !existsSync('public' + thumb)) {
    if (/\.hei[cf]$/i.test(file)) {
      const { default: decode } = await import('heic-convert');
      data = await decode({ buffer: data, format: 'JPEG', quality: 0.95 });
    }
    // Rotate before removing camera metadata. Never modify the originals.
    if (file.startsWith(approved + path.sep)) await fs.copyFile(file, 'public' + src);
    else await sharp(data).rotate().resize(1800, 1800, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 88 }).toFile('public' + src);
    await sharp('public' + src).resize(760, 840, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 83 }).toFile('public' + thumb);
  }
  return { src, thumb };
}

// Use the original folder order. Exported WebP filenames sort by hash instead.
export function labelJars(localPhotos, savedIds = []) {
  const first = localPhotos.findIndex(p => p.code === 'GP-425916');
  const last = localPhotos.findIndex(p => p.code === 'GP-7D3268');
  const ids = new Set(savedIds);
  if (first >= 0 && last >= first) {
    for (const photo of localPhotos.slice(first, last + 1)) ids.add(photo.id);
  }
  for (const photo of localPhotos) {
    if (ids.has(photo.id) || ['GP-425916', 'GP-7D3268'].includes(photo.code)) {
      photo.title = 'PET Jars';
      photo.alt = 'Geopacks PET jars, reference ' + photo.code;
    }
  }
}

const jarFile = path.join(approved, 'jars.json');

export async function prepareGallery(dev = false) {
  const dir = findBottleFolder(dev);
  const local = await photosIn(dir);
  const curated = await photosIn(approved);
  const photos = [];
  const seen = new Set();
  await fs.mkdir(output, { recursive: true });
  const localIds = new Set();
  const inputs = [
    ...local.map(file => [file]),
    ...curated.map(file => [file]),
    ...production.map(([name, ...info]) => [path.join('stock images', name), ...info]),
    ['src/assets/about-preview-bottle.jpg', 'Water bottle line-up', 'Clear water bottles with green caps in a row', 'water'],
    ['src/assets/about-main.jpg', 'Capped PET bottles', 'Blue PET bottles with matching caps', 'about'],
  ];
  for (const [file, title, alt, feature] of inputs) {
    if (!existsSync(file)) continue;
    const data = await fs.readFile(file);
    const exported = file.startsWith(approved + path.sep) && /^([a-f0-9]{20})\.webp$/.exec(path.basename(file));
    const id = exported ? exported[1] : createHash('sha256').update(data).digest('hex').slice(0, 20);
    if (!title && !file.startsWith(approved + path.sep)) localIds.add(id);
    const code = 'GP-' + id.slice(0, 6).toUpperCase();
    // Exclude these photos from both local imports and published gallery assets.
    if (id === '75ebbd9ce34180dee353' || id === '5fd2e21070ac64d2acce') continue;
    const media = await optimise(data, file, id).catch(error => {
      throw new Error('Could not prepare gallery photo ' + file + ' — ' + error.message);
    });
    if (seen.has(id)) {
      const match = photos.find(photo => photo.id === id);
      if (feature) match.feature = feature;
      if (title) Object.assign(match, { title, alt });
      continue;
    }
    seen.add(id);
    photos.push({ id, code, ...media, feature, title: title || 'PET bottle',
      alt: alt || 'Geopacks PET bottle, reference ' + code, fromFolder: !title });
  }
  const saved = existsSync(jarFile) ? JSON.parse(await fs.readFile(jarFile, 'utf8')) : [];
  labelJars(photos.filter(photo => localIds.has(photo.id)));
  labelJars(photos.filter(photo => !localIds.has(photo.id) && saved.includes(photo.id)), saved);
  for (const name of await fs.readdir(output)) {
    const match = /^([a-f0-9]{20})(?:-small)?\.webp$/.exec(name);
    if (match && !seen.has(match[1])) await fs.unlink(path.join(output, name));
  }
  console.log('[gallery] ' + local.length + ' local photos in ' + dir + ' • ' + photos.filter(photo => !photo.feature).length + ' unique photos in Gallery');
  return photos;
}

// Optional, explicit step after review. This never publishes or commits files.
if (process.argv[2] === '--export-bottles') {
  const photos = (await prepareGallery(true)).filter(photo => photo.fromFolder);
  if (!photos.length) throw new Error('No bottle photos to export. Check ' + folder);
  await fs.mkdir(approved, { recursive: true });
  for (const photo of photos) await fs.copyFile('public' + photo.src, path.join(approved, photo.id + '.webp'));
  await fs.writeFile(jarFile, JSON.stringify(photos.filter(p => p.title === 'PET Jars').map(p => p.id)) + '\n');
  console.log('Prepared ' + photos.length + ' photos in ' + approved + ' for review.');
}
