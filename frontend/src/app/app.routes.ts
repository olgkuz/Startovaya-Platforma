import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home-page.component';

const loadCaseDetailPage = () =>
  import('./pages/case-detail/case-detail-page.component').then(
    ({ CaseDetailPageComponent }) => CaseDetailPageComponent,
  );

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    title: 'Стартовая площадка — сайты для малого бизнеса',
  },
  {
    path: 'cases/shower-glass',
    loadComponent: loadCaseDetailPage,
    data: { caseId: 'shower-glass' },
    title: 'Душевые ограждения на заказ — кейс',
  },
  {
    path: 'cases/shelter',
    loadComponent: loadCaseDetailPage,
    data: { caseId: 'shelter' },
    title: 'Shelter — кейс',
  },
  {
    path: 'cases/psychologist',
    loadComponent: loadCaseDetailPage,
    data: { caseId: 'psychologist' },
    title: 'Сайт психолога — кейс',
  },
  {
    path: 'cases/artist',
    loadComponent: loadCaseDetailPage,
    data: { caseId: 'artist' },
    title: 'Сайт художницы — кейс',
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about-page.component').then(
        ({ AboutPageComponent }) => AboutPageComponent,
      ),
    title: 'Обо мне — Стартовая площадка',
  },
  {
    path: 'style-lab',
    loadComponent: () =>
      import('./pages/style-lab/style-lab-page.component').then(
        ({ StyleLabPageComponent }) => StyleLabPageComponent,
      ),
    title: 'Конструктор стиля — Стартовая площадка',
  },
  {
    path: 'privacy',
    loadComponent: () =>
      import('./pages/privacy/privacy-page.component').then(
        ({ PrivacyPageComponent }) => PrivacyPageComponent,
      ),
    title: 'Политика конфиденциальности — Стартовая площадка',
  },
  {
    path: 'consent',
    loadComponent: () =>
      import('./pages/consent/consent-page.component').then(
        ({ ConsentPageComponent }) => ConsentPageComponent,
      ),
    title: 'Согласие на обработку персональных данных — Стартовая площадка',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found-page.component').then(
        ({ NotFoundPageComponent }) => NotFoundPageComponent,
      ),
    title: 'Страница не найдена — Стартовая площадка',
  },
];
