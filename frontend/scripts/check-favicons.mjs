import { access, readFile } from 'node:fs/promises';
import { constants } from 'node:fs';

const outputDirectory = new URL('../dist/startovaya-platforma-frontend/browser/', import.meta.url);
const requiredFiles = [
  'favicon.svg',
  'favicon.ico',
  'favicon-32.png',
  'favicon-192.png',
  'apple-touch-icon.png',
];

await Promise.all(
  requiredFiles.map((fileName) => access(new URL(fileName, outputDirectory), constants.R_OK)),
);

const indexHtml = await readFile(new URL('index.html', outputDirectory), 'utf8');

for (const fileName of ['favicon.svg', 'favicon.ico', 'favicon-32.png', 'apple-touch-icon.png']) {
  if (!indexHtml.includes(fileName)) {
    throw new Error(`В production index.html отсутствует ссылка на ${fileName}`);
  }
}

console.log(`Проверены фирменные favicon-файлы: ${requiredFiles.length}.`);
