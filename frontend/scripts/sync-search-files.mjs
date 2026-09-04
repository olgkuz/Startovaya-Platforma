import assert from 'node:assert/strict';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const siteOrigin = 'https://startovaya-ploshadka.ru';
const outputRoot = join('dist', 'startovaya-platforma-frontend', 'browser');
const publicRoot = 'public';
const checkOnly = process.argv.includes('--check');

const attributeValue = (tag, name) => {
  const match = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
  return match?.[1] ?? null;
};

const findTags = (html, tagName, attributeName, expectedValue) =>
  (html.match(new RegExp(`<${tagName}\\b[^>]*>`, 'g')) ?? []).filter(
    (tag) => attributeValue(tag, attributeName) === expectedValue,
  );

const findIndexFiles = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const nestedFiles = await Promise.all(
    entries.map(async (entry) => {
      const path = join(directory, entry.name);

      if (entry.isDirectory()) {
        return findIndexFiles(path);
      }

      return entry.isFile() && entry.name === 'index.html' ? [path] : [];
    }),
  );

  return nestedFiles.flat();
};

const routeFromFile = (file) => {
  const relativeFile = relative(outputRoot, file).replaceAll('\\', '/');
  return relativeFile === 'index.html' ? '/' : `/${relativeFile.replace(/\/index\.html$/, '')}`;
};

const indexedUrls = [];

for (const file of await findIndexFiles(outputRoot)) {
  const route = routeFromFile(file);
  const html = await readFile(file, 'utf8');
  const robotsTags = findTags(html, 'meta', 'name', 'robots');
  const canonicalTags = findTags(html, 'link', 'rel', 'canonical');

  assert.equal(robotsTags.length, 1, `${route}: meta robots должен быть один`);
  assert.equal(canonicalTags.length, 1, `${route}: canonical должен быть один`);

  const robots = attributeValue(robotsTags[0], 'content');
  const canonical = attributeValue(canonicalTags[0], 'href');
  const expectedCanonical = `${siteOrigin}${route}`;

  assert.equal(canonical, expectedCanonical, `${route}: canonical не соответствует маршруту`);
  assert.ok(
    robots === 'index, follow' || robots === 'noindex, follow',
    `${route}: неизвестное правило robots`,
  );

  if (robots === 'index, follow') {
    indexedUrls.push(canonical);
  }
}

indexedUrls.sort();

const escapeXml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...indexedUrls.flatMap((url) => ['  <url>', `    <loc>${escapeXml(url)}</loc>`, '  </url>']),
  '</urlset>',
  '',
].join('\n');

const robots = [
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${siteOrigin}/sitemap.xml`,
  '',
].join('\n');

const targets = [
  { name: 'public/sitemap.xml', path: join(publicRoot, 'sitemap.xml'), content: sitemap },
  { name: 'public/robots.txt', path: join(publicRoot, 'robots.txt'), content: robots },
  { name: 'dist/sitemap.xml', path: join(outputRoot, 'sitemap.xml'), content: sitemap },
  { name: 'dist/robots.txt', path: join(outputRoot, 'robots.txt'), content: robots },
];

if (checkOnly) {
  for (const target of targets) {
    assert.equal(await readFile(target.path, 'utf8'), target.content, `${target.name} устарел`);
  }

  console.log(`Проверены sitemap.xml и robots.txt. Индексируемых страниц: ${indexedUrls.length}.`);
} else {
  await Promise.all(targets.map((target) => writeFile(target.path, target.content, 'utf8')));
  console.log(`Обновлены sitemap.xml и robots.txt. Индексируемых страниц: ${indexedUrls.length}.`);
}
