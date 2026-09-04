import assert from 'node:assert/strict';
import { stat } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const imageNames = [
  'og-home.png',
  'og-about.png',
  'og-style-lab.png',
  'og-case-shower-glass.png',
  'og-case-shelter.png',
  'og-case-psychologist.png',
  'og-case-artist.png',
];

const directories = [
  join('public', 'social'),
  join('dist', 'startovaya-platforma-frontend', 'browser', 'social'),
];

for (const directory of directories) {
  for (const imageName of imageNames) {
    const path = join(directory, imageName);
    const [metadata, file] = await Promise.all([sharp(path).metadata(), stat(path)]);

    assert.equal(metadata.format, 'png', `${path}: требуется формат PNG`);
    assert.equal(metadata.width, 1200, `${path}: неверная ширина`);
    assert.equal(metadata.height, 630, `${path}: неверная высота`);
    assert.ok(file.size <= 1_000_000, `${path}: файл больше 1 МБ`);
  }
}

console.log(`Проверены социальные изображения: ${imageNames.length}.`);
