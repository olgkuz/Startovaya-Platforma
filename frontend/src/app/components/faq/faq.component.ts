import { ChangeDetectionStrategy, Component } from '@angular/core';

interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqComponent {
  protected readonly items: readonly FaqItem[] = [
    {
      question: 'Нужно ли приходить с готовым техническим заданием?',
      answer:
        'Нет. Для первого разговора достаточно рассказать о бизнесе, текущей ситуации и желаемом результате. Структуру задачи мы сформулируем вместе.',
    },
    {
      question: 'Почему Angular, если нужен обычный сайт?',
      answer:
        'Angular нужен не каждому проекту. Он оправдан для сложных форм, каталогов и развиваемой логики. Для простой задачи я предложу более лёгкий вариант.',
    },
    {
      question: 'Что потребуется для подготовки контента?',
      answer:
        'Рассказ о бизнесе, имеющиеся фотографии, документы, прайс-листы и примеры работ. Я систематизирую материалы и покажу тексты перед публикацией.',
    },
    {
      question: 'Входит ли продвижение?',
      answer:
        'В разработку входят техническая SEO-база и аналитика. Контентное продвижение и рекламные кампании — отдельные направления работ.',
    },
  ];
}
