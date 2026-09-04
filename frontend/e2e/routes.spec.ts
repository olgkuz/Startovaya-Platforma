import { expect, test } from '@playwright/test';

interface RouteExpectation {
  readonly path: string;
  readonly heading: string;
  readonly title: string;
  readonly description: string;
  readonly robots: 'index, follow' | 'noindex, follow';
  readonly canonical: string | null;
  readonly image: string | null;
  readonly imageAlt: string | null;
  readonly openGraphType?: 'website' | 'article';
  readonly structuredDataTypes: readonly string[];
}

const directRoutes: readonly RouteExpectation[] = [
  {
    path: '/',
    heading: 'Ваш сайт — от идеи до запуска',
    title: 'Создание сайтов для малого бизнеса — Стартовая площадка',
    description:
      'Проектирую и разрабатываю сайты для малого бизнеса: исследование, структура, тексты, дизайн, адаптивная разработка, тестирование и запуск.',
    robots: 'index, follow',
    canonical: 'https://startovaya-ploshadka.ru/',
    image: 'https://startovaya-ploshadka.ru/social/og-home.png',
    imageAlt: 'Стартовая площадка — сайты для малого бизнеса от идеи до запуска',
    structuredDataTypes: ['WebSite', 'Organization', 'Person'],
  },
  {
    path: '/about',
    heading: 'Сама проектирую, разрабатываю и запускаю сайты',
    title: 'Ольга Кузнецова — UX/UI-дизайнер и веб-разработчик',
    description:
      'Я UX/UI-дизайнер и веб-разработчик из Санкт-Петербурга. Проектирую сайты для малого бизнеса и частных специалистов, работаю удалённо.',
    robots: 'index, follow',
    canonical: 'https://startovaya-ploshadka.ru/about',
    image: 'https://startovaya-ploshadka.ru/social/og-about.png',
    imageAlt: 'Ольга Кузнецова — UX/UI-дизайнер и веб-разработчик',
    structuredDataTypes: ['Person'],
  },
  {
    path: '/style-lab',
    heading: 'Примерьте стиль будущего сайта',
    title: 'Бесплатный конструктор стиля сайта: цвета и шрифты',
    description:
      'Попробуйте бесплатный конструктор: выберите нишу, цвета, шрифты и композицию и сразу посмотрите пример первого экрана сайта. Без регистрации.',
    robots: 'index, follow',
    canonical: 'https://startovaya-ploshadka.ru/style-lab',
    image: 'https://startovaya-ploshadka.ru/social/og-style-lab.png',
    imageAlt: 'Лаборатория стиля сайта — цвета, шрифты и композиция',
    structuredDataTypes: ['WebApplication'],
  },
  {
    path: '/cases/shower-glass',
    heading: 'Сайт для производителя душевых ограждений на заказ',
    title: 'Разработка сайта для производителя душевых ограждений — кейс',
    description:
      'Рабочий проект локального производства: UX-исследование, выбор и настройка конструкции, галерея, форма заявки и административная панель на Angular и NestJS.',
    robots: 'index, follow',
    canonical: 'https://startovaya-ploshadka.ru/cases/shower-glass',
    image: 'https://startovaya-ploshadka.ru/social/og-case-shower-glass.png',
    imageAlt: 'Кейс сайта для производителя душевых ограждений на заказ',
    openGraphType: 'article',
    structuredDataTypes: ['CreativeWork'],
  },
  {
    path: '/cases/shelter',
    heading: 'Shelter — сервис для приюта',
    title: 'UX/UI-проект сервиса для приюта животных — кейс Shelter',
    description:
      'UX/UI-концепт сервиса для приюта: каталог питомцев, анкета будущего владельца и панель сотрудника для работы с карточками и обращениями.',
    robots: 'index, follow',
    canonical: 'https://startovaya-ploshadka.ru/cases/shelter',
    image: 'https://startovaya-ploshadka.ru/social/og-case-shelter.png',
    imageAlt: 'Кейс UX/UI-концепта сервиса Shelter для приюта животных',
    openGraphType: 'article',
    structuredDataTypes: ['CreativeWork'],
  },
  {
    path: '/cases/psychologist',
    heading: 'Сайт психолога с записью и рабочим кабинетом',
    title: 'Проект сайта психолога с онлайн-записью и кабинетом',
    description:
      'Кейс в разработке: персональный сайт психолога со спокойной подачей услуг, пошаговой записью и прототипом кабинета для работы с обращениями.',
    robots: 'index, follow',
    canonical: 'https://startovaya-ploshadka.ru/cases/psychologist',
    image: 'https://startovaya-ploshadka.ru/social/og-case-psychologist.png',
    imageAlt: 'Кейс сайта психолога с записью и рабочим кабинетом',
    openGraphType: 'article',
    structuredDataTypes: ['CreativeWork'],
  },
  {
    path: '/cases/artist',
    heading: 'Сайт-портфолио художницы с каталогом картин',
    title: 'Сайт-портфолио художницы с каталогом картин — кейс',
    description:
      'Кейс в разработке: сайт художницы с галереей, работами в продаже, заказами напрямую и самостоятельным обновлением каталога картин.',
    robots: 'index, follow',
    canonical: 'https://startovaya-ploshadka.ru/cases/artist',
    image: 'https://startovaya-ploshadka.ru/social/og-case-artist.png',
    imageAlt: 'Кейс сайта-портфолио художницы с каталогом картин',
    openGraphType: 'article',
    structuredDataTypes: ['CreativeWork'],
  },
  {
    path: '/privacy',
    heading: 'Политика в отношении обработки персональных данных',
    title: 'Политика конфиденциальности — Стартовая площадка',
    description:
      'Правила обработки и защиты персональных данных посетителей сайта «Стартовая площадка».',
    robots: 'noindex, follow',
    canonical: 'https://startovaya-ploshadka.ru/privacy',
    image: null,
    imageAlt: null,
    structuredDataTypes: [],
  },
  {
    path: '/consent',
    heading: 'Согласие на обработку персональных данных',
    title: 'Согласие на обработку персональных данных — Стартовая площадка',
    description:
      'Условия обработки персональных данных, добровольно отправленных при обращении по электронной почте или через Telegram.',
    robots: 'noindex, follow',
    canonical: 'https://startovaya-ploshadka.ru/consent',
    image: null,
    imageAlt: null,
    structuredDataTypes: [],
  },
  {
    path: '/missing-e2e-page',
    heading: 'Такой страницы нет',
    title: 'Страница не найдена — Стартовая площадка',
    description:
      'Запрошенная страница не найдена. Перейдите на главную страницу сайта «Стартовая площадка».',
    robots: 'noindex, follow',
    canonical: null,
    image: null,
    imageAlt: null,
    structuredDataTypes: [],
  },
];

for (const route of directRoutes) {
  test(`прямой переход ${route.path} открывает страницу с её SEO-данными`, async ({ page }) => {
    const response = await page.goto(route.path);

    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible();
    await expect(page).toHaveTitle(route.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      route.description,
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', route.robots);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', route.title);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
      'content',
      route.openGraphType ?? 'website',
    );
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute(
      'content',
      route.title,
    );
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);

    const openGraphImage = page.locator('meta[property="og:image"]');
    const twitterImage = page.locator('meta[name="twitter:image"]');

    if (route.image) {
      await expect(openGraphImage).toHaveCount(1);
      await expect(openGraphImage).toHaveAttribute('content', route.image);
      await expect(page.locator('meta[property="og:image:secure_url"]')).toHaveAttribute(
        'content',
        route.image,
      );
      await expect(page.locator('meta[property="og:image:type"]')).toHaveAttribute(
        'content',
        'image/png',
      );
      await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
        'content',
        '1200',
      );
      await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute(
        'content',
        '630',
      );
      await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
        'content',
        route.imageAlt ?? '',
      );
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        'content',
        'summary_large_image',
      );
      await expect(twitterImage).toHaveAttribute('content', route.image);
      await expect(page.locator('meta[name="twitter:image:alt"]')).toHaveAttribute(
        'content',
        route.imageAlt ?? '',
      );
    } else {
      await expect(openGraphImage).toHaveCount(0);
      await expect(twitterImage).toHaveCount(0);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary');
    }

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);

    const canonical = page.locator('link[rel="canonical"]');
    if (route.canonical) {
      await expect(canonical).toHaveCount(1);
      await expect(canonical).toHaveAttribute('href', route.canonical);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        'content',
        route.canonical,
      );
    } else {
      await expect(canonical).toHaveCount(0);
      await expect(page.locator('meta[property="og:url"]')).toHaveCount(0);
    }

    const structuredDataScript = page.locator(
      'script[type="application/ld+json"][data-seo-structured-data="route"]',
    );

    if (route.structuredDataTypes.length === 0) {
      await expect(structuredDataScript).toHaveCount(0);
    } else {
      await expect(structuredDataScript).toHaveCount(1);
      const structuredData = JSON.parse((await structuredDataScript.textContent()) ?? '{}');
      const structuredDataNodes = Array.isArray(structuredData['@graph'])
        ? structuredData['@graph']
        : [structuredData];

      expect(structuredData['@context']).toBe('https://schema.org');
      expect(structuredDataNodes.map((node: Record<string, unknown>) => node['@type'])).toEqual(
        route.structuredDataTypes,
      );
    }
  });
}

test('SEO-данные обновляются при RouterLink-переходе без перезагрузки', async ({ page }) => {
  const structuredDataScript = page.locator(
    'script[type="application/ld+json"][data-seo-structured-data="route"]',
  );

  await page.goto('/privacy');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
  await expect(structuredDataScript).toHaveCount(0);

  await page.getByRole('link', { name: 'На главную' }).first().click();

  await expect(page).toHaveURL(/\/$/);
  await expect(page).toHaveTitle('Создание сайтов для малого бизнеса — Стартовая площадка');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://startovaya-ploshadka.ru/',
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://startovaya-ploshadka.ru/social/og-home.png',
  );
  await expect(structuredDataScript).toHaveCount(1);

  await page.goBack();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
  await expect(structuredDataScript).toHaveCount(0);
});
