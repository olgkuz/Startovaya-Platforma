import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';

type NicheId = 'local' | 'expert' | 'care' | 'creative';
type PaletteId = 'sand' | 'sage' | 'marine' | 'berry';
type FontId = 'modern' | 'editorial' | 'human';
type TextPosition = 'left' | 'center';
type MenuPosition = 'center' | 'right';
type ImageMode = 'none' | 'side' | 'background';
type CopyStatus = 'idle' | 'copied' | 'error';

interface Niche {
  readonly id: NicheId;
  readonly label: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly cta: string;
  readonly note: string;
}

interface Palette {
  readonly id: PaletteId;
  readonly label: string;
  readonly note: string;
  readonly colors: readonly [string, string, string, string];
}

interface FontPair {
  readonly id: FontId;
  readonly label: string;
  readonly heading: string;
  readonly text: string;
  readonly note: string;
}

@Component({
  selector: 'app-style-lab-page',
  imports: [RouterLink, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './style-lab-page.component.html',
  styleUrl: './style-lab-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StyleLabPageComponent {
  protected readonly niches: readonly Niche[] = [
    {
      id: 'local',
      label: 'Небольшой бизнес',
      eyebrow: 'Мастерская в Санкт-Петербурге',
      title: 'Вещи, которые хочется оставить надолго',
      description: 'Делаем предметы для дома небольшими сериями и бережно доставляем по России.',
      cta: 'Посмотреть коллекцию',
      note: 'Спокойная подача, ясная структура и акцент на продукте.',
    },
    {
      id: 'expert',
      label: 'Специалист',
      eyebrow: 'Консультации и сопровождение',
      title: 'Разберём задачу и составим план работы',
      description:
        'Разбираемся в ситуации, определяем опорные точки и составляем реалистичный план действий.',
      cta: 'Обсудить задачу',
      note: 'Личный тон, доверие и понятный следующий шаг.',
    },
    {
      id: 'care',
      label: 'Забота и здоровье',
      eyebrow: 'Пространство бережной поддержки',
      title: 'Индивидуальные консультации очно и онлайн',
      description: 'Индивидуальные встречи в спокойной атмосфере — очно и онлайн.',
      cta: 'Узнать о консультациях',
      note: 'Мягкая контрастность, воздух и отсутствие визуального давления.',
    },
    {
      id: 'creative',
      label: 'Творческий проект',
      eyebrow: 'Авторская студия',
      title: 'Пейзажи, написанные на пленэре',
      description: 'Оригинальные работы, новые серии и история мастерской без посредников.',
      cta: 'Смотреть работы',
      note: 'Выразительная типографика и больше пространства для изображения.',
    },
  ];

  protected readonly palettes: readonly Palette[] = [
    {
      id: 'sand',
      label: 'Тёплый песок',
      note: 'ремесло · интерьер · услуги',
      colors: ['#f4efe5', '#c8a77b', '#753f2f', '#241e1a'],
    },
    {
      id: 'sage',
      label: 'Тихий шалфей',
      note: 'забота · образование · экология',
      colors: ['#f1f2eb', '#aeb9a2', '#446455', '#1d2823'],
    },
    {
      id: 'marine',
      label: 'Морской воздух',
      note: 'технологии · производство · сервис',
      colors: ['#edf3f1', '#8fbab4', '#176c73', '#12383c'],
    },
    {
      id: 'berry',
      label: 'Приглушённая ягода',
      note: 'культура · красота · авторский бренд',
      colors: ['#f6eff1', '#d6a7b0', '#8a3f57', '#38232b'],
    },
  ];

  protected readonly fonts: readonly FontPair[] = [
    {
      id: 'modern',
      label: 'Onest + Manrope',
      heading: 'Onest',
      text: 'Manrope',
      note: 'Современно и нейтрально',
    },
    {
      id: 'editorial',
      label: 'Prata + Onest',
      heading: 'Prata',
      text: 'Onest',
      note: 'Характерно и изящно',
    },
    {
      id: 'human',
      label: 'Lora + Manrope',
      heading: 'Lora',
      text: 'Manrope',
      note: 'Тепло и человечно',
    },
  ];

  protected readonly selectedNicheId = signal<NicheId>('local');
  protected readonly selectedPaletteId = signal<PaletteId>('sand');
  protected readonly selectedFontId = signal<FontId>('modern');
  protected readonly textPosition = signal<TextPosition>('left');
  protected readonly menuPosition = signal<MenuPosition>('right');
  protected readonly imageMode = signal<ImageMode>('side');
  protected readonly copyStatus = signal<CopyStatus>('idle');

  protected readonly selectedNiche = computed(
    () => this.niches.find((item) => item.id === this.selectedNicheId()) ?? this.niches[0],
  );
  protected readonly selectedPalette = computed(
    () => this.palettes.find((item) => item.id === this.selectedPaletteId()) ?? this.palettes[0],
  );
  protected readonly selectedFont = computed(
    () => this.fonts.find((item) => item.id === this.selectedFontId()) ?? this.fonts[0],
  );

  protected selectNiche(id: NicheId): void {
    this.selectedNicheId.set(id);
    this.resetCopyStatus();

    const recommended: Record<NicheId, PaletteId> = {
      local: 'sand',
      expert: 'marine',
      care: 'sage',
      creative: 'berry',
    };
    this.selectedPaletteId.set(recommended[id]);
  }

  protected selectPalette(id: PaletteId): void {
    this.selectedPaletteId.set(id);
    this.resetCopyStatus();
  }

  protected selectFont(id: FontId): void {
    this.selectedFontId.set(id);
    this.resetCopyStatus();
  }

  protected setTextPosition(position: TextPosition): void {
    this.textPosition.set(position);
    this.resetCopyStatus();
  }

  protected setMenuPosition(position: MenuPosition): void {
    this.menuPosition.set(position);
    this.resetCopyStatus();
  }

  protected setImageMode(mode: ImageMode): void {
    this.imageMode.set(mode);
    this.resetCopyStatus();
  }

  protected async copySelection(): Promise<void> {
    const textPosition = this.textPosition() === 'left' ? 'слева' : 'по центру';
    const menuPosition = this.menuPosition() === 'center' ? 'по центру' : 'справа';
    const imageMode: Record<ImageMode, string> = {
      none: 'без изображения',
      side: 'изображение справа',
      background: 'изображение на фоне',
    };
    const selection = [
      'Стартовая площадка — выбранное сочетание',
      `Ниша: ${this.selectedNiche().label}`,
      `Палитра: ${this.selectedPalette().label}`,
      `Шрифты: ${this.selectedFont().label}`,
      `Заголовок: ${textPosition}`,
      `Меню: ${menuPosition}`,
      `Изображение: ${imageMode[this.imageMode()]}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(selection);
      this.copyStatus.set('copied');
    } catch {
      this.copyStatus.set('error');
    }
  }

  private resetCopyStatus(): void {
    if (this.copyStatus() !== 'idle') {
      this.copyStatus.set('idle');
    }
  }
}
