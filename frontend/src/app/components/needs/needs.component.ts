import { ChangeDetectionStrategy, Component } from '@angular/core';

interface BusinessNeed {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-needs',
  templateUrl: './needs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NeedsComponent {
  protected readonly needs: readonly BusinessNeed[] = [
    {
      number: '01',
      title: 'Сайта ещё нет',
      description:
        'Есть работающий бизнес, услуги и материалы, но их нужно собрать в понятную систему.',
    },
    {
      number: '02',
      title: 'Сайт устарел',
      description: 'Информация, мобильная версия или путь до обращения требуют обновления.',
    },
    {
      number: '03',
      title: 'Предложение сложно объяснить',
      description:
        'Клиент выбирает варианты, материалы и комплектации — нужен каталог или конфигуратор.',
    },
    {
      number: '04',
      title: 'Не хочется искать команду',
      description: 'Структуру, содержание, дизайн и разработку можно обсудить с одним человеком.',
    },
  ];
}
