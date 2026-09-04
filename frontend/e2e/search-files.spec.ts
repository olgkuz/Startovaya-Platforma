import { expect, test } from '@playwright/test';

const indexedUrls = [
  'https://startovaya-ploshadka.ru/',
  'https://startovaya-ploshadka.ru/about',
  'https://startovaya-ploshadka.ru/cases/artist',
  'https://startovaya-ploshadka.ru/cases/psychologist',
  'https://startovaya-ploshadka.ru/cases/shelter',
  'https://startovaya-ploshadka.ru/cases/shower-glass',
  'https://startovaya-ploshadka.ru/style-lab',
] as const;

test('robots.txt разрешает обход сайта и указывает sitemap', async ({ request }) => {
  const response = await request.get('/robots.txt');

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('text/plain');
  expect(await response.text()).toBe(
    [
      'User-agent: *',
      'Allow: /',
      '',
      'Sitemap: https://startovaya-ploshadka.ru/sitemap.xml',
      '',
    ].join('\n'),
  );
});

test('sitemap.xml содержит только индексируемые canonical-адреса', async ({ request }) => {
  const response = await request.get('/sitemap.xml');
  const sitemap = await response.text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('xml');
  expect(urls).toEqual(indexedUrls);
  expect(new Set(urls).size).toBe(urls.length);
  expect(sitemap).not.toContain('<lastmod>');
  expect(sitemap).not.toContain('/privacy');
  expect(sitemap).not.toContain('/consent');
});
