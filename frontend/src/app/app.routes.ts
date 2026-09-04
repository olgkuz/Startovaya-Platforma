import { Routes } from '@angular/router';
import { SeoRouteData } from './core/seo/seo.models';
import {
  createAboutStructuredData,
  createCaseStructuredData,
  createHomeStructuredData,
  createStyleLabStructuredData,
} from './core/seo/structured-data';
import { JsonLdObject } from './core/seo/structured-data.models';
import { HomePageComponent } from './pages/home/home-page.component';

const loadCaseDetailPage = () =>
  import('./pages/case-detail/case-detail-page.component').then(
    ({ CaseDetailPageComponent }) => CaseDetailPageComponent,
  );

type StructuredDataFactory = (metadata: SeoRouteData) => JsonLdObject;

const seoData = (
  metadata: SeoRouteData,
  structuredDataFactory?: StructuredDataFactory,
): SeoRouteData => ({
  ...metadata,
  ...(structuredDataFactory ? { structuredData: structuredDataFactory(metadata) } : {}),
});

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    data: {
      seo: seoData(
        {
          title: 'Создание сайтов для малого бизнеса — Стартовая площадка',
          description:
            'Проектирую и разрабатываю сайты для малого бизнеса: исследование, структура, тексты, дизайн, адаптивная разработка, тестирование и запуск.',
          robots: 'index, follow',
          canonicalPath: '/',
          imagePath: '/social/og-home.png',
          imageAlt: 'Стартовая площадка — сайты для малого бизнеса от идеи до запуска',
        },
        createHomeStructuredData,
      ),
    },
  },
  {
    path: 'cases/shower-glass',
    loadComponent: loadCaseDetailPage,
    data: {
      caseId: 'shower-glass',
      seo: seoData(
        {
          title: 'Разработка сайта для производителя душевых ограждений — кейс',
          description:
            'Рабочий проект локального производства: UX-исследование, выбор и настройка конструкции, галерея, форма заявки и административная панель на Angular и NestJS.',
          robots: 'index, follow',
          canonicalPath: '/cases/shower-glass',
          openGraphType: 'article',
          imagePath: '/social/og-case-shower-glass.png',
          imageAlt: 'Кейс сайта для производителя душевых ограждений на заказ',
        },
        createCaseStructuredData(
          'Сайт для производителя душевых ограждений на заказ',
          'Рабочий сайт',
          '/cases/shower-glass',
          '/case-showerglass-assets/current/home-desktop.webp',
        ),
      ),
    },
  },
  {
    path: 'cases/shelter',
    loadComponent: loadCaseDetailPage,
    data: {
      caseId: 'shelter',
      seo: seoData(
        {
          title: 'UX/UI-проект сервиса для приюта животных — кейс Shelter',
          description:
            'UX/UI-концепт сервиса для приюта: каталог питомцев, анкета будущего владельца и панель сотрудника для работы с карточками и обращениями.',
          robots: 'index, follow',
          canonicalPath: '/cases/shelter',
          openGraphType: 'article',
          imagePath: '/social/og-case-shelter.png',
          imageAlt: 'Кейс UX/UI-концепта сервиса Shelter для приюта животных',
        },
        createCaseStructuredData(
          'Shelter — сервис для приюта',
          'Концепт',
          '/cases/shelter',
          '/case-shelter-assets/current/home-desktop.webp',
        ),
      ),
    },
  },
  {
    path: 'cases/psychologist',
    loadComponent: loadCaseDetailPage,
    data: {
      caseId: 'psychologist',
      seo: seoData(
        {
          title: 'Проект сайта психолога с онлайн-записью и кабинетом',
          description:
            'Кейс в разработке: персональный сайт психолога со спокойной подачей услуг, пошаговой записью и прототипом кабинета для работы с обращениями.',
          robots: 'index, follow',
          canonicalPath: '/cases/psychologist',
          openGraphType: 'article',
          imagePath: '/social/og-case-psychologist.png',
          imageAlt: 'Кейс сайта психолога с записью и рабочим кабинетом',
        },
        createCaseStructuredData(
          'Сайт психолога с записью и рабочим кабинетом',
          'В разработке',
          '/cases/psychologist',
          '/case-psychologist-assets/current/home-desktop.webp',
        ),
      ),
    },
  },
  {
    path: 'cases/artist',
    loadComponent: loadCaseDetailPage,
    data: {
      caseId: 'artist',
      seo: seoData(
        {
          title: 'Сайт-портфолио художницы с каталогом картин — кейс',
          description:
            'Кейс в разработке: сайт художницы с галереей, работами в продаже, заказами напрямую и самостоятельным обновлением каталога картин.',
          robots: 'index, follow',
          canonicalPath: '/cases/artist',
          openGraphType: 'article',
          imagePath: '/social/og-case-artist.png',
          imageAlt: 'Кейс сайта-портфолио художницы с каталогом картин',
        },
        createCaseStructuredData(
          'Сайт-портфолио художницы с каталогом картин',
          'В разработке',
          '/cases/artist',
          '/case-artist-assets/current/home-desktop.webp',
        ),
      ),
    },
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about-page.component').then(
        ({ AboutPageComponent }) => AboutPageComponent,
      ),
    data: {
      seo: seoData(
        {
          title: 'Ольга Кузнецова — UX/UI-дизайнер и веб-разработчик',
          description:
            'Я UX/UI-дизайнер и веб-разработчик из Санкт-Петербурга. Проектирую сайты для малого бизнеса и частных специалистов, работаю удалённо.',
          robots: 'index, follow',
          canonicalPath: '/about',
          imagePath: '/social/og-about.png',
          imageAlt: 'Ольга Кузнецова — UX/UI-дизайнер и веб-разработчик',
        },
        createAboutStructuredData,
      ),
    },
  },
  {
    path: 'style-lab',
    loadComponent: () =>
      import('./pages/style-lab/style-lab-page.component').then(
        ({ StyleLabPageComponent }) => StyleLabPageComponent,
      ),
    data: {
      seo: seoData(
        {
          title: 'Бесплатный конструктор стиля сайта: цвета и шрифты',
          description:
            'Попробуйте бесплатный конструктор: выберите нишу, цвета, шрифты и композицию и сразу посмотрите пример первого экрана сайта. Без регистрации.',
          robots: 'index, follow',
          canonicalPath: '/style-lab',
          imagePath: '/social/og-style-lab.png',
          imageAlt: 'Лаборатория стиля сайта — цвета, шрифты и композиция',
        },
        createStyleLabStructuredData,
      ),
    },
  },
  {
    path: 'privacy',
    loadComponent: () =>
      import('./pages/privacy/privacy-page.component').then(
        ({ PrivacyPageComponent }) => PrivacyPageComponent,
      ),
    data: {
      seo: seoData({
        title: 'Политика конфиденциальности — Стартовая площадка',
        description:
          'Правила обработки и защиты персональных данных посетителей сайта «Стартовая площадка».',
        robots: 'noindex, follow',
        canonicalPath: '/privacy',
      }),
    },
  },
  {
    path: 'consent',
    loadComponent: () =>
      import('./pages/consent/consent-page.component').then(
        ({ ConsentPageComponent }) => ConsentPageComponent,
      ),
    data: {
      seo: seoData({
        title: 'Согласие на обработку персональных данных — Стартовая площадка',
        description:
          'Условия обработки персональных данных, добровольно отправленных при обращении по электронной почте или через Telegram.',
        robots: 'noindex, follow',
        canonicalPath: '/consent',
      }),
    },
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found-page.component').then(
        ({ NotFoundPageComponent }) => NotFoundPageComponent,
      ),
    data: {
      seo: seoData({
        title: 'Страница не найдена — Стартовая площадка',
        description:
          'Запрошенная страница не найдена. Перейдите на главную страницу сайта «Стартовая площадка».',
        robots: 'noindex, follow',
        canonicalPath: null,
      }),
    },
  },
];
