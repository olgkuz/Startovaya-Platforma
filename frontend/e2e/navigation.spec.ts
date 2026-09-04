import { expect, test } from '@playwright/test';

test('главная страница загружается без горизонтальной прокрутки', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Стартовая площадка/);
  await expect(
    page.getByRole('heading', { level: 1, name: /Ваш сайт — от идеи до запуска/ }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Нужен сайт', exact: true })).toBeVisible();

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});

test('RouterLink открывает страницу «Обо мне» без перезагрузки приложения', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    (window as typeof window & { __e2eMarker?: string }).__e2eMarker = 'router-is-active';
  });

  await page.getByRole('link', { name: /Подробнее обо мне/ }).click();

  await expect(page).toHaveURL(/\/about$/);
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'Сама проектирую, разрабатываю и запускаю сайты',
    }),
  ).toBeVisible();
  const marker = await page.evaluate(
    () => (window as typeof window & { __e2eMarker?: string }).__e2eMarker,
  );
  expect(marker).toBe('router-is-active');
});

test('мобильное меню открывается и ведёт к разделу кейсов', async ({ page }, testInfo) => {
  test.skip(
    testInfo.project.name !== 'mobile-chromium',
    'Сценарий предназначен для мобильного меню',
  );
  await page.goto('/');

  await page.getByRole('button', { name: 'Открыть основное меню' }).click();
  const navigation = page.getByRole('navigation', { name: 'Основная навигация' });
  await expect(page.getByRole('button', { name: 'Закрыть основное меню' })).toHaveAttribute(
    'aria-expanded',
    'true',
  );

  await navigation.getByRole('link', { name: 'Кейсы', exact: true }).click();

  await expect(page).toHaveURL(/\/#cases$/);
  await expect(page.getByRole('button', { name: 'Открыть основное меню' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await expect(
    page.getByRole('heading', { name: /Показываю не только результат/ }),
  ).toBeInViewport();
});

test('посетитель открывает кейс и возвращается к списку', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: /Душевые ограждения на заказ/ }).click();
  await expect(page).toHaveURL(/\/cases\/shower-glass$/);
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'Сайт для производителя душевых ограждений на заказ',
    }),
  ).toBeVisible();

  await page.getByRole('link', { name: /Все кейсы/ }).click();
  await expect(page).toHaveURL(/\/#cases$/);
  await expect(
    page.getByRole('heading', { name: /Показываю не только результат/ }),
  ).toBeInViewport();
});
