import { ChangeDetectionStrategy, Component } from '@angular/core';

interface PortfolioCase {
  readonly href: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly status: string;
  readonly title: string;
  readonly description: string;
  readonly action: string;
}

@Component({
  selector: 'app-cases',
  templateUrl: './cases.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CasesComponent {
  protected readonly cases: readonly PortfolioCase[] = [
    {
      href: '/cases/shower-glass',
      image: '/case-showerglass-assets/current/home-desktop.png',
      imageAlt: 'Главная страница сайта душевых ограждений',
      status: 'рабочий проект',
      title: 'Душевые ограждения на заказ',
      description:
        'Исследование аудитории, структура, контент, каталог, конфигуратор, Angular-разработка и запуск.',
      action: 'Посмотреть, как принимались решения →',
    },
    {
      href: '/cases/shelter',
      image: '/case-shelter-assets/current/home-desktop.png',
      imageAlt: 'Главная страница концепта Shelter',
      status: 'продуктовый концепт',
      title: 'Shelter — сервис для приюта',
      description:
        'Каталог питомцев, анкета будущего владельца, SOS-сценарий и прототип административной панели.',
      action: 'Посмотреть продуктовые сценарии →',
    },
    {
      href: '/cases/psychologist',
      image: '/case-psychologist-assets/current/home-desktop.png',
      imageAlt: 'Актуальная версия сайта и сценария записи к психологу',
      status: 'сайт + кабинет · в разработке',
      title: 'Личная страница психолога',
      description:
        'Структура доверия, поддерживающая фраза дня, пошаговая заявка и кабинет для обращений, клиентов и посещений.',
      action: 'Посмотреть сайт и кабинет →',
    },
    {
      href: '/cases/artist',
      image: '/case-artist-assets/current/home-desktop.png',
      imageAlt: 'Текущая Angular-версия персонального сайта художницы',
      status: 'Angular · в разработке',
      title: 'Персональный сайт художницы',
      description:
        'Личная галерея, прямой контакт с покупателем, картины на заказ и простое самостоятельное обновление каталога.',
      action: 'Посмотреть исследование и frontend →',
    },
  ];
}
