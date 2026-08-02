import { Routes } from '@angular/router';
import { AboutPageComponent } from './pages/about/about-page.component';
import { CaseDetailPageComponent } from './pages/case-detail/case-detail-page.component';
import { ConsentPageComponent } from './pages/consent/consent-page.component';
import { HomePageComponent } from './pages/home/home-page.component';
import { NotFoundPageComponent } from './pages/not-found/not-found-page.component';
import { PrivacyPageComponent } from './pages/privacy/privacy-page.component';
import { StyleLabPageComponent } from './pages/style-lab/style-lab-page.component';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    title: 'Стартовая площадка — сайты для малого бизнеса',
  },
  {
    path: 'cases/shower-glass',
    component: CaseDetailPageComponent,
    data: { caseId: 'shower-glass' },
    title: 'Душевые ограждения на заказ — кейс',
  },
  {
    path: 'cases/shelter',
    component: CaseDetailPageComponent,
    data: { caseId: 'shelter' },
    title: 'Shelter — кейс',
  },
  {
    path: 'cases/psychologist',
    component: CaseDetailPageComponent,
    data: { caseId: 'psychologist' },
    title: 'Сайт психолога — кейс',
  },
  {
    path: 'cases/artist',
    component: CaseDetailPageComponent,
    data: { caseId: 'artist' },
    title: 'Сайт художницы — кейс',
  },
  {
    path: 'about',
    component: AboutPageComponent,
    title: 'Обо мне — Стартовая площадка',
  },
  {
    path: 'style-lab',
    component: StyleLabPageComponent,
    title: 'Конструктор стиля — Стартовая площадка',
  },
  {
    path: 'privacy',
    component: PrivacyPageComponent,
    title: 'Политика конфиденциальности — Стартовая площадка',
  },
  {
    path: 'consent',
    component: ConsentPageComponent,
    title: 'Согласие на обработку персональных данных — Стартовая площадка',
  },
  {
    path: '**',
    component: NotFoundPageComponent,
    title: 'Страница не найдена — Стартовая площадка',
  },
];
