import type { SeoRouteData } from './seo.models';
import { SITE_NAME, SITE_ORIGIN } from './seo.models';
import type { JsonLdObject } from './structured-data.models';

const SITE_URL = `${SITE_ORIGIN}/`;
const ABOUT_URL = `${SITE_ORIGIN}/about`;
const PERSON_ID = `${ABOUT_URL}#person`;
const ORGANIZATION_ID = `${SITE_URL}#organization`;
const WEBSITE_ID = `${SITE_URL}#website`;
const CONTACT_EMAIL = 'hello@startovaya-ploshadka.ru';

const personReference = (): JsonLdObject => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Ольга Кузнецова',
  url: ABOUT_URL,
});

const websiteReference = (): JsonLdObject => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL,
});

const personData = (description?: string): JsonLdObject => ({
  ...personReference(),
  ...(description ? { description } : {}),
  jobTitle: 'UX/UI-дизайнер и веб-разработчик',
  email: CONTACT_EMAIL,
  knowsAbout: [
    'UX-исследования',
    'UI-дизайн',
    'Проектирование интерфейсов',
    'Angular',
    'NestJS',
    'Веб-разработка',
  ],
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'Санкт-Петербургский политехнический университет Петра Великого',
  },
});

export const createHomeStructuredData = (seo: SeoRouteData): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
      description: seo.description,
      inLanguage: 'ru-RU',
      publisher: {
        '@id': ORGANIZATION_ID,
      },
    },
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      legalName: 'ИП Кузнецова Ольга Владимировна',
      url: SITE_URL,
      email: CONTACT_EMAIL,
      founder: {
        '@id': PERSON_ID,
      },
    },
    personData(),
  ],
});

export const createAboutStructuredData = (seo: SeoRouteData): JsonLdObject => ({
  '@context': 'https://schema.org',
  ...personData(seo.description),
  mainEntityOfPage: ABOUT_URL,
});

export const createStyleLabStructuredData = (seo: SeoRouteData): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  '@id': `${SITE_ORIGIN}/style-lab#application`,
  name: 'Лаборатория стиля сайта',
  url: `${SITE_ORIGIN}/style-lab`,
  description: seo.description,
  applicationCategory: 'DesignApplication',
  operatingSystem: 'Любая платформа с современным браузером',
  browserRequirements: 'Требуется современный браузер с поддержкой JavaScript',
  inLanguage: 'ru-RU',
  isAccessibleForFree: true,
  offers: {
    '@type': 'Offer',
    price: 0,
    priceCurrency: 'RUB',
  },
  creator: personReference(),
  isPartOf: websiteReference(),
});

export const createCaseStructuredData = (
  name: string,
  status: string,
  path: `/${string}`,
  imagePath: `/${string}`,
) =>
  (seo: SeoRouteData): JsonLdObject => {
    const url = `${SITE_ORIGIN}${path}`;

    return {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      '@id': `${url}#case-study`,
      name,
      headline: seo.title,
      description: seo.description,
      url,
      image: `${SITE_ORIGIN}${imagePath}`,
      inLanguage: 'ru-RU',
      creativeWorkStatus: status,
      creator: personReference(),
      isPartOf: websiteReference(),
      mainEntityOfPage: url,
    };
  };
