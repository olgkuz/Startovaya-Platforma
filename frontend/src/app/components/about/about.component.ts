import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Education {
  readonly number: string;
  readonly direction: string;
  readonly title: string;
  readonly kind: string;
  readonly place: string;
}

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  protected readonly education: readonly Education[] = [
    {
      number: '01',
      direction: 'основа',
      title: 'Инженер-механик',
      kind: 'Высшее инженерное образование',
      place: 'СПбПУ Петра Великого',
    },
    {
      number: '02',
      direction: 'бизнес',
      title: 'Экономика предприятия',
      kind: 'Магистратура',
      place: 'СПбПУ Петра Великого',
    },
    {
      number: '03',
      direction: 'интерфейсы',
      title: 'UX/UI-дизайнер',
      kind: 'Профессиональная переподготовка',
      place: 'СПбПУ Петра Великого',
    },
    {
      number: '04',
      direction: 'разработка',
      title: 'Разработчик веб-приложений',
      kind: 'Fullstack JavaScript / TypeScript',
      place: 'СПбПУ Петра Великого',
    },
  ];
}
