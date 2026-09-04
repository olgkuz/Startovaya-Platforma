import { ChangeDetectionStrategy, Component } from '@angular/core';

interface BusinessNeed {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-needs',
  templateUrl: './needs.component.html',
  styleUrl: './needs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NeedsComponent {
  protected readonly needs: readonly BusinessNeed[] = [
    {
      number: '01',
      title: 'Сайта ещё нет',
      description:
        'Бизнес уже работает, услуги и материалы есть, но их нужно собрать и понятно представить на сайте.',
    },
    {
      number: '02',
      title: 'Сайт устарел',
      description:
        'Информация устарела, сайтом неудобно пользоваться с телефона или посетителю сложно связаться с вами.',
    },
    {
      number: '03',
      title: 'Сложно сформулировать задачу',
      description:
        'Понятно, что сайт нужен, но пока неясно, какие страницы, материалы и функции понадобятся. Я помогу разобраться и составить план работы.',
    },
    {
      number: '04',
      title: 'Не хочется искать команду',
      description: 'Структуру, тексты, дизайн и разработку можно обсудить с одним человеком.',
    },
  ];
}
