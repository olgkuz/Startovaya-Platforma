import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Service {
  readonly number: string;
  readonly kind: string;
  readonly title: string;
  readonly description: string;
  readonly items: readonly string[];
  readonly price: string;
  readonly term: string;
  readonly action: string;
  readonly featured?: boolean;
}

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesComponent {
  protected readonly services: readonly Service[] = [
    {
      number: '01',
      kind: 'бесплатный аудит',
      title: 'Аудит существующего сайта',
      description:
        'Не всегда сайт нужно переделывать целиком. Сначала я посмотрю ключевые страницы и отмечу проблемы, которые стоит исправить в первую очередь.',
      items: [
        'проверка главной и до двух ключевых страниц;',
        'структура, мобильная версия и формы;',
        '5–7 проблем по приоритету;',
        'краткий план и предварительная смета работ.',
      ],
      price: 'бесплатно',
      term: 'до 5 рабочих дней',
      action: 'Хочу аудит →',
      featured: true,
    },
    {
      number: '02',
      kind: 'одна страница',
      title: 'Лендинг для специалиста или мастера',
      description:
        'Для психолога, художника, мастера, консультанта или другого частного специалиста.',
      items: [
        'первая встреча и разбор нескольких конкурентов;',
        'структура, тексты и до 10 фотографий;',
        'UI-дизайн и адаптивная разработка;',
        'контакты, базовое SEO, аналитика и публикация.',
      ],
      price: 'от 10 000 ₽',
      term: '2–3 недели',
      action: 'Нужен лендинг →',
    },
    {
      number: '03',
      kind: 'несколько страниц',
      title: 'Сайт для небольшого бизнеса',
      description:
        'Для мастера, небольшой компании или локального производства, которому нужно представить услуги, работы и способы связи.',
      items: [
        'знакомство с бизнесом и анализ конкурентов;',
        'структура, тексты и обработка фотографий;',
        'UI-дизайн и адаптивная разработка;',
        'формы, аналитика, техническое SEO и запуск.',
      ],
      price: 'от 50 000 ₽',
      term: '4–5 недель',
      action: 'Нужен сайт →',
    },
    {
      number: '04',
      kind: 'сложный выбор',
      title: 'Каталог или конфигуратор',
      description:
        'Для бизнеса, где посетителю нужно выбрать модель, материал, размер или комплектацию до разговора с менеджером.',
      items: [
        'сценарий выбора, структура каталога и карточек;',
        'фильтры, сравнение или пошаговая настройка;',
        'подготовка описаний и изображений;',
        'административная часть и интеграции — при необходимости.',
      ],
      price: 'от 70 000 ₽',
      term: '6–8 недель',
      action: 'Нужен каталог →',
    },
  ];
}
