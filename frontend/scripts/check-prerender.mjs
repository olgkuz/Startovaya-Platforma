import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const outputRoot = join('dist', 'startovaya-platforma-frontend', 'browser');
const siteOrigin = 'https://startovaya-ploshadka.ru';

const routes = [
  {
    path: '/',
    title: 'Создание сайтов для малого бизнеса — Стартовая площадка',
    robots: 'index, follow',
    imagePath: '/social/og-home.png',
    imageAlt: 'Стартовая площадка — сайты для малого бизнеса от идеи до запуска',
    structuredDataTypes: ['WebSite', 'Organization', 'Person'],
  },
  {
    path: '/about',
    title: 'Ольга Кузнецова — UX/UI-дизайнер и веб-разработчик',
    robots: 'index, follow',
    imagePath: '/social/og-about.png',
    imageAlt: 'Ольга Кузнецова — UX/UI-дизайнер и веб-разработчик',
    structuredDataTypes: ['Person'],
  },
  {
    path: '/style-lab',
    title: 'Бесплатный конструктор стиля сайта: цвета и шрифты',
    robots: 'index, follow',
    imagePath: '/social/og-style-lab.png',
    imageAlt: 'Лаборатория стиля сайта — цвета, шрифты и композиция',
    structuredDataTypes: ['WebApplication'],
  },
  {
    path: '/cases/shower-glass',
    title: 'Разработка сайта для производителя душевых ограждений — кейс',
    robots: 'index, follow',
    imagePath: '/social/og-case-shower-glass.png',
    imageAlt: 'Кейс сайта для производителя душевых ограждений на заказ',
    structuredDataTypes: ['CreativeWork'],
  },
  {
    path: '/cases/shelter',
    title: 'UX/UI-проект сервиса для приюта животных — кейс Shelter',
    robots: 'index, follow',
    imagePath: '/social/og-case-shelter.png',
    imageAlt: 'Кейс UX/UI-концепта сервиса Shelter для приюта животных',
    structuredDataTypes: ['CreativeWork'],
  },
  {
    path: '/cases/psychologist',
    title: 'Проект сайта психолога с онлайн-записью и кабинетом',
    robots: 'index, follow',
    imagePath: '/social/og-case-psychologist.png',
    imageAlt: 'Кейс сайта психолога с записью и рабочим кабинетом',
    structuredDataTypes: ['CreativeWork'],
  },
  {
    path: '/cases/artist',
    title: 'Сайт-портфолио художницы с каталогом картин — кейс',
    robots: 'index, follow',
    imagePath: '/social/og-case-artist.png',
    imageAlt: 'Кейс сайта-портфолио художницы с каталогом картин',
    structuredDataTypes: ['CreativeWork'],
  },
  {
    path: '/privacy',
    title: 'Политика конфиденциальности — Стартовая площадка',
    robots: 'noindex, follow',
    imagePath: null,
    imageAlt: null,
    structuredDataTypes: [],
  },
  {
    path: '/consent',
    title: 'Согласие на обработку персональных данных — Стартовая площадка',
    robots: 'noindex, follow',
    imagePath: null,
    imageAlt: null,
    structuredDataTypes: [],
  },
];

const attributeValue = (tag, name) => {
  const match = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
  return match?.[1] ?? null;
};

const findTags = (html, tagName, attributeName, attributeValueExpected) =>
  (html.match(new RegExp(`<${tagName}\\b[^>]*>`, 'g')) ?? []).filter(
    (tag) => attributeValue(tag, attributeName) === attributeValueExpected,
  );

const routeFile = (path) =>
  path === '/' ? join(outputRoot, 'index.html') : join(outputRoot, path.slice(1), 'index.html');

for (const route of routes) {
  const html = await readFile(routeFile(route.path), 'utf8');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? null;
  const descriptionTags = findTags(html, 'meta', 'name', 'description');
  const robotsTags = findTags(html, 'meta', 'name', 'robots');
  const openGraphTitleTags = findTags(html, 'meta', 'property', 'og:title');
  const openGraphDescriptionTags = findTags(html, 'meta', 'property', 'og:description');
  const openGraphUrlTags = findTags(html, 'meta', 'property', 'og:url');
  const openGraphImageTags = findTags(html, 'meta', 'property', 'og:image');
  const openGraphSecureImageTags = findTags(html, 'meta', 'property', 'og:image:secure_url');
  const openGraphImageTypeTags = findTags(html, 'meta', 'property', 'og:image:type');
  const openGraphImageWidthTags = findTags(html, 'meta', 'property', 'og:image:width');
  const openGraphImageHeightTags = findTags(html, 'meta', 'property', 'og:image:height');
  const openGraphImageAltTags = findTags(html, 'meta', 'property', 'og:image:alt');
  const twitterCardTags = findTags(html, 'meta', 'name', 'twitter:card');
  const twitterTitleTags = findTags(html, 'meta', 'name', 'twitter:title');
  const twitterImageTags = findTags(html, 'meta', 'name', 'twitter:image');
  const twitterImageAltTags = findTags(html, 'meta', 'name', 'twitter:image:alt');
  const canonicalTags = findTags(html, 'link', 'rel', 'canonical');
  const structuredDataScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)].filter(
    ([, attributes]) => {
      const openingTag = `<script${attributes}>`;
      return (
        attributeValue(openingTag, 'type') === 'application/ld+json' &&
        attributeValue(openingTag, 'data-seo-structured-data') === 'route'
      );
    },
  );
  const expectedCanonical = `${siteOrigin}${route.path === '/' ? '/' : route.path}`;

  assert.equal(title, route.title, `${route.path}: неверный <title>`);
  assert.match(html, /<app-root\b[^>]*>[\s\S]*<h1\b/i, `${route.path}: в HTML нет H1`);
  assert.equal(descriptionTags.length, 1, `${route.path}: description должен быть один`);
  assert.ok(
    (attributeValue(descriptionTags[0], 'content')?.length ?? 0) >= 50,
    `${route.path}: description слишком короткий`,
  );
  assert.equal(robotsTags.length, 1, `${route.path}: robots должен быть один`);
  assert.equal(attributeValue(robotsTags[0], 'content'), route.robots);
  assert.equal(canonicalTags.length, 1, `${route.path}: canonical должен быть один`);
  assert.equal(attributeValue(canonicalTags[0], 'href'), expectedCanonical);
  assert.equal(openGraphTitleTags.length, 1, `${route.path}: og:title должен быть один`);
  assert.equal(attributeValue(openGraphTitleTags[0], 'content'), route.title);
  assert.equal(openGraphDescriptionTags.length, 1, `${route.path}: og:description должен быть один`);
  assert.equal(
    attributeValue(openGraphDescriptionTags[0], 'content'),
    attributeValue(descriptionTags[0], 'content'),
  );
  assert.equal(openGraphUrlTags.length, 1, `${route.path}: og:url должен быть один`);
  assert.equal(attributeValue(openGraphUrlTags[0], 'content'), expectedCanonical);
  assert.equal(twitterTitleTags.length, 1, `${route.path}: twitter:title должен быть один`);
  assert.equal(attributeValue(twitterTitleTags[0], 'content'), route.title);

  if (route.imagePath) {
    const expectedImage = `${siteOrigin}${route.imagePath}`;
    assert.equal(openGraphImageTags.length, 1, `${route.path}: og:image должен быть один`);
    assert.equal(attributeValue(openGraphImageTags[0], 'content'), expectedImage);
    assert.equal(openGraphSecureImageTags.length, 1);
    assert.equal(attributeValue(openGraphSecureImageTags[0], 'content'), expectedImage);
    assert.equal(attributeValue(openGraphImageTypeTags[0], 'content'), 'image/png');
    assert.equal(attributeValue(openGraphImageWidthTags[0], 'content'), '1200');
    assert.equal(attributeValue(openGraphImageHeightTags[0], 'content'), '630');
    assert.equal(attributeValue(openGraphImageAltTags[0], 'content'), route.imageAlt);
    assert.equal(attributeValue(twitterCardTags[0], 'content'), 'summary_large_image');
    assert.equal(attributeValue(twitterImageTags[0], 'content'), expectedImage);
    assert.equal(attributeValue(twitterImageAltTags[0], 'content'), route.imageAlt);
  } else {
    assert.equal(openGraphImageTags.length, 0, `${route.path}: og:image не требуется`);
    assert.equal(openGraphSecureImageTags.length, 0);
    assert.equal(openGraphImageTypeTags.length, 0);
    assert.equal(openGraphImageWidthTags.length, 0);
    assert.equal(openGraphImageHeightTags.length, 0);
    assert.equal(openGraphImageAltTags.length, 0);
    assert.equal(attributeValue(twitterCardTags[0], 'content'), 'summary');
    assert.equal(twitterImageTags.length, 0);
    assert.equal(twitterImageAltTags.length, 0);
  }

  if (route.structuredDataTypes.length === 0) {
    assert.equal(structuredDataScripts.length, 0, `${route.path}: JSON-LD не требуется`);
    continue;
  }

  assert.equal(structuredDataScripts.length, 1, `${route.path}: JSON-LD должен быть один`);
  const structuredData = JSON.parse(structuredDataScripts[0][2]);
  const structuredDataNodes = Array.isArray(structuredData['@graph'])
    ? structuredData['@graph']
    : [structuredData];
  const structuredDataTypes = structuredDataNodes.map((node) => node['@type']);

  assert.equal(structuredData['@context'], 'https://schema.org');
  assert.deepEqual(structuredDataTypes, route.structuredDataTypes, `${route.path}: неверные типы JSON-LD`);
  assert.ok(
    JSON.stringify(structuredData).includes(expectedCanonical),
    `${route.path}: JSON-LD не содержит адрес страницы`,
  );
  assert.doesNotMatch(
    JSON.stringify(structuredData),
    /Сикейроса|780203494309|PostalAddress/,
    `${route.path}: JSON-LD содержит закрытые персональные данные`,
  );
}

console.log(`Проверено предрендеренных страниц: ${routes.length}.`);
