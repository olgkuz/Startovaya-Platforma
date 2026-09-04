import { ChangeDetectionStrategy, Component } from '@angular/core';

interface ProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-process',
  templateUrl: './process.component.html',
  styleUrl: './process.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProcessComponent {
  protected readonly steps: readonly ProcessStep[] = [
    {
      number: '01',
      title: 'Исследуем задачу',
      description:
        'Определяем группы будущих клиентов, их интересы, задачи и сомнения. Анализируем конкурентов, их сильные и слабые стороны, продумываем путь пользователя по сайту.',
    },
    {
      number: '02',
      title: 'Строим маршрут',
      description:
        'Составляю карту сайта, определяю разделы и готовлю прототипы для компьютера и телефона.',
    },
    {
      number: '03',
      title: 'Выбираем стиль',
      description:
        'Согласуем шрифты, цвета, композицию и стиль элементов. После этого я готовлю дизайн страниц.',
    },
    {
      number: '04',
      title: 'Готовим материалы',
      description:
        'Готовлю тексты, обрабатываю фотографии и привожу все материалы к единому стилю.',
    },
    {
      number: '05',
      title: 'Разрабатываем и запускаем',
      description:
        'Разрабатываю адаптивный сайт, тестирую его на разных устройствах и публикую на домене.',
    },
  ];
}
