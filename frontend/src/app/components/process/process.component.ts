import { ChangeDetectionStrategy, Component } from '@angular/core';

interface ProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-process',
  templateUrl: './process.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProcessComponent {
  protected readonly steps: readonly ProcessStep[] = [
    {
      number: '01',
      title: 'Определяем направление',
      description: 'Изучаем бизнес, аудиторию и задачу сайта.',
    },
    {
      number: '02',
      title: 'Строим маршрут',
      description: 'Создаём структуру, содержание и путь пользователя.',
    },
    {
      number: '03',
      title: 'Собираем проект',
      description: 'Готовим тексты, фотографии, прототип и дизайн.',
    },
    {
      number: '04',
      title: 'Запускаем',
      description: 'Разрабатываем, тестируем и публикуем сайт.',
    },
    {
      number: '05',
      title: 'Набираем высоту',
      description: 'Подключаем аналитику и планируем развитие по данным.',
    },
  ];
}
