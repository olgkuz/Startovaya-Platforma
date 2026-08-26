import { access, stat, unlink } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const frontendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const deleteOriginals = process.argv.includes('--delete-originals');

const interfaceImages = [
  'public/case-artist-assets/current/home-desktop.png',
  'public/case-artist-assets/current/home-mobile.png',
  'public/case-psychologist-assets/current/home-desktop.png',
  'public/case-psychologist-assets/current/home-mobile.png',
  'public/case-psychologist-assets/current/support-button.png',
  'public/case-psychologist-assets/current/support-modal.png',
  'public/case-psychologist-assets/current/booking-flow.png',
  'public/case-psychologist-assets/current/admin-dashboard.png',
  'public/case-shelter-assets/current/home-desktop.png',
  'public/case-shelter-assets/current/home-mobile.png',
  'public/case-shelter-assets/current/pets-desktop.png',
  'public/case-shelter-assets/current/pet-desktop.png',
  'public/case-shelter-assets/current/adoption-desktop.png',
  'public/case-showerglass-assets/current/home-desktop.png',
  'public/case-showerglass-assets/current/home-mobile.png',
  'public/case-showerglass-assets/current/gallery-desktop.png',
  'public/case-showerglass-assets/current/configurator-desktop.png',
  'public/case-showerglass-assets/research/user-flow.png',
  'public/case-showerglass-assets/research/site-map.png',
  'public/case-showerglass-assets/research/adaptive-wireframes.png',
];

const diplomaImages = [
  'public/about-documents/engineering-cover-clean.jpg',
  'public/about-documents/engineering-diploma-clean.jpg',
  'public/about-documents/economics-cover-clean.jpg',
  'public/about-documents/economics-master-clean.jpg',
  'public/about-documents/ux-cover-clean.jpg',
  'public/about-documents/ux-diploma-clean.jpg',
  'public/about-documents/ux-media-design-clean.jpg',
  'public/about-documents/web-cover-clean.jpg',
  'public/about-documents/web-fullstack-clean.jpg',
  'public/about-documents/web-basics-clean.jpg',
  'public/about-documents/web-seo-clean.jpg',
];

const jobs = [
  ...interfaceImages.map((source) => ({
    source,
    options: source.endsWith('case-shelter-assets/current/pets-desktop.png')
      ? { effort: 6, quality: 86, smartSubsample: true }
      : { effort: 6, nearLossless: true, quality: 86, smartSubsample: true },
  })),
  ...diplomaImages.map((source) => ({
    source,
    options: { effort: 6, quality: 84, smartSubsample: true },
  })),
];

let originalBytes = 0;
let optimizedBytes = 0;
let converted = 0;

for (const job of jobs) {
  const sourcePath = path.join(frontendRoot, job.source);
  const outputPath = sourcePath.replace(/\.(?:png|jpe?g)$/i, '.webp');

  try {
    await access(sourcePath);
  } catch {
    continue;
  }

  const before = await stat(sourcePath);
  await sharp(sourcePath).rotate().webp(job.options).toFile(outputPath);
  const after = await stat(outputPath);

  originalBytes += before.size;
  optimizedBytes += after.size;
  converted += 1;

  if (deleteOriginals) {
    await unlink(sourcePath);
  }

  const saving = Math.round((1 - after.size / before.size) * 100);
  console.log(`${job.source} -> ${path.basename(outputPath)} (${saving}% меньше)`);
}

if (converted === 0) {
  console.log('Исходные PNG/JPG уже оптимизированы или отсутствуют.');
} else {
  const savedMegabytes = (originalBytes - optimizedBytes) / 1024 / 1024;
  console.log(`Готово: ${converted} файлов, экономия ${savedMegabytes.toFixed(2)} МБ.`);
}
