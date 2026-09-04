import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';

type EducationId = 'engineering' | 'economics' | 'ux' | 'development';

interface DiplomaSlide {
  readonly src: string;
  readonly alt: string;
  readonly label: string;
}

interface EducationItem {
  readonly id: EducationId;
  readonly number: string;
  readonly year: string;
  readonly direction: string;
  readonly title: string;
  readonly kind: string;
  readonly place: string;
  readonly description: string;
  readonly relevance: string;
  readonly slides: readonly DiplomaSlide[];
}

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, SiteFooterComponent, SiteHeaderComponent],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPageComponent {
  protected readonly education: readonly EducationItem[] = [
    {
      id: 'engineering',
      number: '01',
      year: '2003',
      direction: 'системы',
      title: 'Инженер-механик',
      kind: 'Высшее инженерное образование',
      place: 'Санкт-Петербургский политехнический университет',
      description:
        'Инженерная подготовка научила разбирать сложную задачу на части, учитывать ограничения и проверять решение до запуска.',
      relevance:
        'В веб-проектах это помогает продумывать структуру, связи между страницами и техническую логику до начала разработки.',
      slides: [
        {
          src: '/about-documents/engineering-cover-clean.webp',
          alt: 'Обложка диплома о высшем образовании',
          label: 'Обложка диплома',
        },
        {
          src: '/about-documents/engineering-diploma-clean.webp',
          alt: 'Диплом инженера-механика Ольги Кузнецовой',
          label: 'Квалификация «инженер-механик»',
        },
      ],
    },
    {
      id: 'economics',
      number: '02',
      year: '2013',
      direction: 'бизнес',
      title: 'Магистр экономики',
      kind: 'Магистратура · экономика предприятия',
      place: 'Санкт-Петербургский политехнический университет',
      description:
        'Обучение дополнило технический взгляд пониманием процессов компании, маркетинга, затрат и целей бизнеса.',
      relevance:
        'Эти знания помогают определить, кому нужен сайт, какую информацию показать и какое действие предложить посетителю.',
      slides: [
        {
          src: '/about-documents/economics-cover-clean.webp',
          alt: 'Обложка диплома магистра',
          label: 'Обложка диплома',
        },
        {
          src: '/about-documents/economics-master-clean.webp',
          alt: 'Диплом магистра экономики Ольги Кузнецовой',
          label: 'Магистр по направлению «Экономика»',
        },
      ],
    },
    {
      id: 'ux',
      number: '03',
      year: '2024',
      direction: 'интерфейсы',
      title: 'UX/UI-дизайнер',
      kind: 'Профессиональная переподготовка',
      place: 'Санкт-Петербургский политехнический университет Петра Великого',
      description:
        'Исследования аудитории, информационная архитектура, прототипы, визуальная система и адаптивные интерфейсы.',
      relevance:
        'Использую исследования, карту сайта и прототипы, чтобы выстроить понятный путь от первого экрана до обращения.',
      slides: [
        {
          src: '/about-documents/ux-cover-clean.webp',
          alt: 'Обложка диплома о профессиональной переподготовке',
          label: 'Обложка диплома',
        },
        {
          src: '/about-documents/ux-diploma-clean.webp',
          alt: 'Диплом по дизайну пользовательских веб-интерфейсов Ольги Кузнецовой',
          label: 'Дизайн пользовательских веб-интерфейсов',
        },
        {
          src: '/about-documents/ux-media-design-clean.webp',
          alt: 'Удостоверение о повышении квалификации в области веб-дизайна',
          label: 'Дополнительная подготовка в веб-дизайне',
        },
      ],
    },
    {
      id: 'development',
      number: '04',
      year: '2025',
      direction: 'разработка',
      title: 'Разработчик веб-приложений',
      kind: 'Fullstack · JavaScript / TypeScript',
      place: 'Санкт-Петербургский политехнический университет Петра Великого',
      description:
        'Frontend и серверная часть: TypeScript, Angular, API, базы данных, административные интерфейсы и подготовка проекта к публикации.',
      relevance:
        'Проектирую макет с учётом будущей разработки, сама переношу его в код и проверяю сайт на разных устройствах.',
      slides: [
        {
          src: '/about-documents/web-cover-clean.webp',
          alt: 'Обложка диплома о профессиональной переподготовке',
          label: 'Обложка диплома',
        },
        {
          src: '/about-documents/web-fullstack-clean.webp',
          alt: 'Диплом разработчика веб-приложений Ольги Кузнецовой',
          label: 'Fullstack JavaScript / TypeScript',
        },
        {
          src: '/about-documents/web-basics-clean.webp',
          alt: 'Удостоверение по основам создания веб-сайтов',
          label: 'Основы создания веб-сайтов',
        },
        {
          src: '/about-documents/web-seo-clean.webp',
          alt: 'Удостоверение о повышении квалификации по SEO',
          label: 'Поисковая оптимизация',
        },
      ],
    },
  ];

  protected readonly activeSlides = signal<Record<EducationId, number>>({
    engineering: 0,
    economics: 0,
    ux: 0,
    development: 0,
  });

  protected currentSlide(item: EducationItem): DiplomaSlide {
    return item.slides[this.activeSlides()[item.id]];
  }

  protected previousSlide(item: EducationItem): void {
    const current = this.activeSlides()[item.id];
    const next = (current - 1 + item.slides.length) % item.slides.length;
    this.setSlide(item.id, next);
  }

  protected nextSlide(item: EducationItem): void {
    const current = this.activeSlides()[item.id];
    const next = (current + 1) % item.slides.length;
    this.setSlide(item.id, next);
  }

  protected setSlide(id: EducationId, index: number): void {
    this.activeSlides.update((slides) => ({ ...slides, [id]: index }));
  }
}
