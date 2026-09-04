import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SiteHeaderComponent } from './site-header.component';

describe('SiteHeaderComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteHeaderComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render the agreed navigation in the right order', () => {
    const fixture = TestBed.createComponent(SiteHeaderComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    const links = Array.from(
      root.querySelectorAll<HTMLAnchorElement>('.nav a'),
    ).map((link) => ({ href: link.getAttribute('href'), text: link.textContent?.trim() }));

    expect(links).toEqual([
      { href: '/#services', text: 'Услуги' },
      { href: '/#cases', text: 'Кейсы' },
      { href: '/#process', text: 'Процесс' },
      { href: '/#about', text: 'Обо мне' },
      { href: '/style-lab', text: 'Конструктор стиля →' },
      { href: '/#contact', text: 'Связаться' },
    ]);
  });

  it('should open and close the mobile menu', () => {
    const fixture = TestBed.createComponent(SiteHeaderComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    const button = root.querySelector<HTMLButtonElement>('.nav-menu-toggle');
    const navigation = root.querySelector<HTMLElement>('.nav');

    button?.click();
    fixture.detectChanges();
    expect(button?.getAttribute('aria-expanded')).toBe('true');
    expect(navigation?.classList.contains('is-open')).toBeTrue();

    button?.click();
    fixture.detectChanges();
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(navigation?.classList.contains('is-open')).toBeFalse();
  });

  it('should close the menu with Escape and return focus to the button', () => {
    const fixture = TestBed.createComponent(SiteHeaderComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    const button = root.querySelector<HTMLButtonElement>('.nav-menu-toggle');
    button?.click();
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
  });

  it('should close the mobile menu after a navigation link is selected', () => {
    const fixture = TestBed.createComponent(SiteHeaderComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    const button = root.querySelector<HTMLButtonElement>('.nav-menu-toggle');
    const link = root.querySelector<HTMLAnchorElement>('.nav a');
    button?.click();
    fixture.detectChanges();

    link?.dispatchEvent(new Event('click', { bubbles: true }));
    fixture.detectChanges();

    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(root.querySelector('.nav')?.classList.contains('is-open')).toBeFalse();
  });
});
