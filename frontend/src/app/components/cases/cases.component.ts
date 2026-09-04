import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface PortfolioCase {
  readonly href: string;
  readonly image: string;
  readonly mobileImage: string;
  readonly imageAlt: string;
  readonly status: string;
  readonly statusTone: 'live' | 'concept' | 'progress';
  readonly title: string;
  readonly description: string;
  readonly action: string;
}

@Component({
  selector: 'app-cases',
  imports: [RouterLink],
  templateUrl: './cases.component.html',
  styleUrl: './cases.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CasesComponent {
  protected readonly cases: readonly PortfolioCase[] = [
    {
      href: '/cases/shower-glass',
      image: '/case-showerglass-assets/current/home-card-desktop.webp',
      mobileImage: '/case-showerglass-assets/current/home-card-mobile.webp',
      imageAlt: 'Главная страница сайта душевых ограждений',
      status: 'Рабочий сайт',
      statusTone: 'live',
      title: 'Душевые ограждения на заказ',
      description:
        'Рабочий сайт локального производства: выбор конструкции и комплектации, большая галерея, полезные статьи, форма заявки и административная панель.',
      action: 'Посмотреть кейс →',
    },
    {
      href: '/cases/shelter',
      image: '/case-shelter-assets/current/home-card-desktop.webp',
      mobileImage: '/case-shelter-assets/current/home-card-mobile.webp',
      imageAlt: 'Главная страница концепта Shelter',
      status: 'Концепт',
      statusTone: 'concept',
      title: 'Shelter — сервис для приюта',
      description:
        'Концепт сервиса для приюта: каталог питомцев, анкета будущего владельца и панель для сотрудников.',
      action: 'Посмотреть кейс →',
    },
    {
      href: '/cases/psychologist',
      image: '/case-psychologist-assets/current/home-card-desktop.webp',
      mobileImage: '/case-psychologist-assets/current/home-card-mobile.webp',
      imageAlt: 'Актуальная версия сайта и сценария записи к психологу',
      status: 'В разработке',
      statusTone: 'progress',
      title: 'Сайт психолога',
      description:
        'Персональный сайт с понятной записью и кабинетом для работы с обращениями и расписанием.',
      action: 'Посмотреть кейс →',
    },
    {
      href: '/cases/artist',
      image: '/case-artist-assets/current/home-card-desktop.webp',
      mobileImage: '/case-artist-assets/current/home-card-mobile.webp',
      imageAlt: 'Текущая Angular-версия персонального сайта художницы',
      status: 'В разработке',
      statusTone: 'progress',
      title: 'Сайт-портфолио художницы',
      description:
        'Сайт-портфолио с галереей, продажей работ, заказами и простым обновлением каталога.',
      action: 'Посмотреть кейс →',
    },
  ];
}
