import { expect, test } from '@playwright/test';

test('на странице «Обо мне» переключается документ в карусели', async ({ page }) => {
  await page.goto('/about');

  const education = page.getByRole('article').filter({
    has: page.getByRole('heading', { name: 'Инженер-механик' }),
  });
  await expect(
    education.getByRole('img', { name: 'Обложка диплома о высшем образовании' }),
  ).toBeVisible();

  await education.getByRole('button', { name: 'Следующий документ: Инженер-механик' }).click();

  await expect(
    education.getByRole('img', { name: 'Диплом инженера-механика Ольги Кузнецовой' }),
  ).toBeVisible();
  await expect(education.getByText('Квалификация «инженер-механик»')).toBeVisible();
});

test('конструктор применяет выбранные нишу, палитру и шрифты', async ({ page }) => {
  await page.goto('/style-lab');

  const niche = page.getByRole('group', { name: /Ниша/ });
  const palettes = page.getByRole('group', { name: /Цветовая палитра/ });
  const fonts = page.getByRole('group', { name: /Пара шрифтов/ });

  await niche.getByRole('button', { name: 'Специалист', exact: true }).click();
  await palettes.getByRole('button', { name: /Приглушённая ягода/ }).click();
  await fonts.getByRole('button', { name: /Prata \+ Onest/ }).click();

  await expect(niche.getByRole('button', { name: 'Специалист', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.locator('.site-preview').getByRole('heading', { level: 2 })).toHaveText(
    'Разберём задачу и составим план работы',
  );
  await expect(page.locator('.preview-summary strong')).toContainText(
    'Специалист · Приглушённая ягода · Prata + Onest',
  );
});

test('выбранное сочетание копируется в буфер обмена', async ({ page }) => {
  await page.goto('/style-lab');

  const copyButton = page.getByRole('button', { name: 'Скопировать выбранное сочетание' });
  await copyButton.click();

  await expect(page.getByRole('button', { name: 'Выбор скопирован' })).toBeVisible();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toContain('Стартовая площадка — выбранное сочетание');
});

test('контактные ссылки содержат правильные адреса', async ({ page }) => {
  await page.goto('/');

  const telegram = page.getByRole('link', { name: 'Открыть Telegram-бот Стартовой площадки' });
  await expect(telegram).toHaveAttribute('href', 'https://t.me/StartovayaPloshadkaBot');
  await expect(telegram).toHaveAttribute('target', '_blank');
  await expect(page.getByRole('link', { name: /электронную почту/ })).toHaveAttribute(
    'href',
    'mailto:hello@startovaya-ploshadka.ru',
  );
});
