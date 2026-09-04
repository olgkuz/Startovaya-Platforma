import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const publicDirectory = new URL('../public/', import.meta.url);
const source = await readFile(new URL('favicon.svg', publicDirectory));

async function renderPng(size) {
  return sharp(source).resize(size, size).png().toBuffer();
}

function createIco(images) {
  const headerSize = 6;
  const directoryEntrySize = 16;
  const directorySize = directoryEntrySize * images.length;
  const header = Buffer.alloc(headerSize + directorySize);

  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  let imageOffset = header.length;

  images.forEach(({ size, data }, index) => {
    const entryOffset = headerSize + index * directoryEntrySize;

    header.writeUInt8(size === 256 ? 0 : size, entryOffset);
    header.writeUInt8(size === 256 ? 0 : size, entryOffset + 1);
    header.writeUInt8(0, entryOffset + 2);
    header.writeUInt8(0, entryOffset + 3);
    header.writeUInt16LE(1, entryOffset + 4);
    header.writeUInt16LE(32, entryOffset + 6);
    header.writeUInt32LE(data.length, entryOffset + 8);
    header.writeUInt32LE(imageOffset, entryOffset + 12);
    imageOffset += data.length;
  });

  return Buffer.concat([header, ...images.map(({ data }) => data)]);
}

const [png32, png48, png180, png192] = await Promise.all(
  [32, 48, 180, 192].map(renderPng),
);

await Promise.all([
  writeFile(new URL('favicon-32.png', publicDirectory), png32),
  writeFile(new URL('apple-touch-icon.png', publicDirectory), png180),
  writeFile(new URL('favicon-192.png', publicDirectory), png192),
  writeFile(
    new URL('favicon.ico', publicDirectory),
    createIco([
      { size: 32, data: png32 },
      { size: 48, data: png48 },
    ]),
  ),
]);

console.log('Фирменные favicon-файлы обновлены.');
