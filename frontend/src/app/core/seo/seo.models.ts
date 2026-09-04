import type { JsonLdObject } from './structured-data.models';

export type SeoRobots = 'index, follow' | 'noindex, follow';

export type OpenGraphType = 'website' | 'article';

export interface SeoRouteData {
  readonly title: string;
  readonly description: string;
  readonly robots: SeoRobots;
  readonly canonicalPath: `/${string}` | null;
  readonly openGraphType?: OpenGraphType;
  readonly imagePath?: `/${string}`;
  readonly imageAlt?: string;
  readonly structuredData?: JsonLdObject;
}

export const SEO_ROUTE_DATA_KEY = 'seo';
export const SITE_ORIGIN = 'https://startovaya-ploshadka.ru';
export const SITE_NAME = 'Стартовая площадка';
export const SITE_LOCALE = 'ru_RU';
