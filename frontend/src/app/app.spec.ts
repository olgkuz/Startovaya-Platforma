import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, TitleStrategy } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { SeoService } from './core/seo/seo.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), { provide: TitleStrategy, useClass: SeoService }],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the homepage title', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Ваш сайт');
    expect(compiled.querySelector('.hero-copy .eyebrow')?.textContent).toContain(
      'Сайты для небольших компаний и частных специалистов',
    );
    expect(compiled.querySelector('.hero-copy .lead')?.textContent).toContain(
      'На всех этапах вы общаетесь напрямую со мной',
    );
    expect(compiled.querySelector('.site-card .mono')?.textContent).toContain('03 / готовый сайт');
    expect(compiled.querySelector('#needs-title')?.textContent).toContain(
      'Если внутри компании некому заниматься сайтом',
    );
    const needs = compiled.querySelectorAll('.need');
    expect(needs.length).toBe(4);
    expect(needs[2]?.textContent).toContain('Сложно сформулировать задачу');
    expect(needs[3]?.textContent).toContain('Не хочется искать команду');
    expect(compiled.querySelector('#services-title')?.textContent).toContain('С чего можно начать');
    const services = compiled.querySelectorAll('.service-card');
    expect(services.length).toBe(4);
    expect(services[0]?.textContent).toContain('Хочу аудит');
    expect(services[1]?.textContent).toContain('2–3 недели');
    expect(services[2]?.textContent).toContain('Нужен сайт');
    expect(services[3]?.textContent).toContain('Нужен каталог');
    expect(compiled.querySelector('#services')?.textContent).not.toContain('ориентировочно');
    expect(compiled.querySelector('#cases-title')?.textContent).toContain(
      'Показываю не только результат, но и работу над проектом',
    );
    const cases = compiled.querySelectorAll<HTMLAnchorElement>('.case-card');
    expect(cases.length).toBe(4);
    expect(cases[0]?.classList.contains('case-card-featured')).toBeTrue();
    expect(cases[0]?.textContent).toContain('Рабочий сайт');
    expect(cases[1]?.textContent).toContain('Концепт');
    expect(cases[2]?.textContent).toContain('В разработке');
    expect(
      Array.from(cases).every((item) => item.textContent?.includes('Посмотреть кейс')),
    ).toBeTrue();
    expect(
      Array.from(compiled.querySelectorAll<HTMLImageElement>('.case-media img')).every((image) =>
        image.getAttribute('src')?.includes('home-card-desktop.webp'),
      ),
    ).toBeTrue();
    expect(compiled.querySelector('#process-title')?.textContent).toContain(
      'От исследованиядо запуска',
    );
    const processSteps = compiled.querySelectorAll('.step');
    expect(processSteps.length).toBe(5);
    expect(processSteps[0]?.textContent).toContain('Исследуем задачу');
    expect(processSteps[4]?.textContent).toContain('Разрабатываем и запускаем');
    expect(compiled.querySelector('#process')?.textContent).not.toContain('Набираем высоту');
    expect(compiled.querySelector('#about-title')?.textContent).toContain(
      'Веду проект сама — от первой встречи до публикации',
    );
    const facts = compiled.querySelectorAll('.fact');
    expect(facts.length).toBe(3);
    expect(facts[0]?.textContent).toContain('Вижу систему целиком');
    expect(facts[1]?.textContent).toContain('Учитываю задачи бизнеса');
    expect(facts[2]?.textContent).toContain('Соединяю дизайн и разработку');
    expect(compiled.querySelector('#about')?.textContent).not.toContain('Образование и опыт');
    expect(compiled.querySelector('#about .education-path')).toBeNull();
    const faqQuestions = compiled.querySelectorAll('.faq-list summary');
    expect(faqQuestions.length).toBe(4);
    expect(faqQuestions[1]?.textContent).toContain('Как выбирается технология для сайта?');
    expect(faqQuestions[3]?.textContent).toContain('Входит ли продвижение сайта?');
    expect(compiled.querySelector('#contact-title')?.textContent).toContain(
      'Расскажите немного о своём бизнесе',
    );
    expect(
      compiled.querySelector<HTMLAnchorElement>('a[href="https://t.me/StartovayaPloshadkaBot"]'),
    ).toBeTruthy();
    expect(
      compiled.querySelector<HTMLAnchorElement>(
        '.contact-actions a[href="mailto:hello@startovaya-ploshadka.ru"]',
      )?.textContent,
    ).toContain('Написать на почту');
    expect(compiled.querySelector('.footer-links')).toBeTruthy();
    expect(compiled.querySelector('.footer-legal-links')).toBeTruthy();
  });

  it('should render the privacy route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/privacy');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Политика в отношении обработки персональных данных',
    );
  });

  it('should render the consent route for email and Telegram enquiries', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/consent');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Согласие на обработку персональных данных',
    );
    expect(compiled.textContent).toContain('email или через Telegram');
    expect(compiled.textContent).not.toContain('Черновик для разработки');
  });

  it('should render a case route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/cases/shower-glass');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Сайт для производителя душевых ограждений на заказ',
    );
    expect(compiled.querySelector('.case-badge')?.textContent).toContain('Рабочий сайт');
    expect(compiled.querySelector('#case-task-title')?.textContent).toContain(
      'помочь посетителю подготовиться к расчёту',
    );
    expect(compiled.querySelector('#case-gallery-title')?.textContent).toContain(
      'Примеры установленных ограждений',
    );
    expect(compiled.querySelector('#case-scenarios-title')?.textContent).toContain(
      'От выбора конструкции до заявки',
    );
    expect(compiled.querySelector('.case-scenarios .eyebrow')?.textContent).toContain(
      'Путь пользователя',
    );
    expect(compiled.querySelectorAll('.case-scenario-grid figure').length).toBe(4);
    expect(compiled.querySelector('.case-scenario-grid')?.textContent).toContain(
      'Семь этапов заказа',
    );
    expect(
      compiled.querySelector<HTMLAnchorElement>('a[href="https://www.steklodush-spb.ru/gallery"]'),
    ).toBeTruthy();
    expect(compiled.querySelector('#case-result-title')?.textContent).toContain(
      'отправить заявку на предварительный расчёт',
    );
    expect(
      compiled.querySelector<HTMLAnchorElement>(
        '.case-actions .button[href="https://www.steklodush-spb.ru/"]',
      ),
    ).toBeTruthy();
  });

  it('should render the Shelter concept with its service scenarios', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/cases/shelter');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Shelter — сервис для приюта');
    expect(compiled.querySelector('.case-badge')?.textContent).toContain('Концепт');
    expect(compiled.querySelector('#case-task-title')?.textContent).toContain(
      'не превращать выбор питомца в витрину',
    );
    expect(compiled.querySelector('#case-scenarios-title')?.textContent).toContain(
      'Каталог, анкета и панель сотрудника',
    );
    expect(compiled.querySelectorAll('.case-scenario-grid figure').length).toBe(3);
    expect(compiled.querySelector('.case-gallery')).toBeNull();
    expect(compiled.querySelector('.case-actions a[target="_blank"]')).toBeNull();
  });

  it('should render the psychologist case with booking and cabinet scenarios', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/cases/psychologist');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Сайт психолога с записью и рабочим кабинетом',
    );
    expect(compiled.querySelector('.case-badge')?.textContent).toContain('В разработке');
    expect(compiled.querySelector('#case-scenarios-title')?.textContent).toContain(
      'Запись и работа с обращениями',
    );
    expect(compiled.querySelectorAll('.case-scenario-grid figure').length).toBe(3);
  });

  it('should render the artist case as a work in progress', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/cases/artist');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Сайт-портфолио художницы с каталогом картин',
    );
    expect(compiled.querySelector('.case-badge')?.textContent).toContain('В разработке');
    expect(compiled.querySelectorAll('.case-highlights article').length).toBe(4);
    expect(compiled.querySelector('.case-scenarios')).toBeNull();
    expect(compiled.querySelector('#case-result-title')?.textContent).toContain(
      'Следующие этапы — галерея, карточка картины и административная часть',
    );
  });

  it('should render the about route with four education stories', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/about');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Сама проектирую, разрабатываю и запускаю сайты',
    );
    expect(compiled.querySelectorAll('.education-story').length).toBe(4);
    expect(compiled.querySelector('#principles-title')?.textContent).toContain(
      'Я отвечаю за проект на всех этапах',
    );
    expect(compiled.querySelector('#education-page-title')?.textContent).toContain(
      'Как складывался мой опыт',
    );
    expect(compiled.textContent).not.toContain('Фотографию добавим');
  });

  it('should render the interactive style lab route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/style-lab');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Примерьте стиль');
    expect(compiled.querySelectorAll('.palette-choice').length).toBe(4);
    expect(compiled.querySelector('.site-preview')).toBeTruthy();
    expect(compiled.querySelector('.copy-choice')?.textContent).toContain(
      'Скопировать выбранное сочетание',
    );
    expect(compiled.querySelector('.lab-outro h2')?.textContent).toContain(
      'Понравившееся сочетание можно взять за отправную точку',
    );
    expect(compiled.querySelectorAll('.lab-mobile-jump').length).toBe(2);

    const nicheButtons = compiled.querySelectorAll<HTMLButtonElement>('.choice');
    nicheButtons[1]?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.demo-copy h2')?.textContent).toContain(
      'Разберём задачу и составим план работы',
    );

    const layoutButtons = compiled.querySelectorAll<HTMLButtonElement>('.segmented button');
    expect(
      Array.from(layoutButtons).every((button) => button.hasAttribute('aria-pressed')),
    ).toBeTrue();
    expect(
      compiled.querySelectorAll<HTMLAnchorElement>('.site-preview a[tabindex="-1"]').length,
    ).toBe(6);
  });

  it('should navigate to the about page through RouterLink without a page reload', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    const link = (fixture.nativeElement as HTMLElement).querySelector<HTMLAnchorElement>(
      '.about-more',
    );
    link?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(router.url).toBe('/about');
    expect((fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toContain(
      'Сама проектирую, разрабатываю и запускаю сайты',
    );
  });

  it('should navigate from the style lab to the contact section through RouterLink', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/style-lab');
    fixture.detectChanges();
    await fixture.whenStable();

    const link = (fixture.nativeElement as HTMLElement).querySelector<HTMLAnchorElement>(
      '.lab-outro .button',
    );
    link?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(router.url).toBe('/#contact');
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('#contact-title')?.textContent,
    ).toContain('Расскажите немного о своём бизнесе');
  });

  it('should render the not-found route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/missing-page');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Такой страницы нет');
    expect(compiled.querySelector<HTMLAnchorElement>('a[href="/"]')).toBeTruthy();
  });

  it('should update route metadata and remove stale canonical tags', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const document = TestBed.inject(DOCUMENT);
    const structuredDataSelector =
      'script[type="application/ld+json"][data-seo-structured-data="route"]';

    await router.navigateByUrl('/privacy');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(document.title).toBe('Политика конфиденциальности — Стартовая площадка');
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex, follow',
    );
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://startovaya-ploshadka.ru/privacy',
    );
    expect(document.head.querySelector('meta[property="og:image"]')).toBeNull();
    expect(document.head.querySelector('meta[name="twitter:image"]')).toBeNull();
    expect(document.head.querySelector('meta[name="twitter:card"]')?.getAttribute('content')).toBe(
      'summary',
    );
    expect(document.head.querySelector(structuredDataSelector)).toBeNull();

    await router.navigateByUrl('/about');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(document.title).toBe('Ольга Кузнецова — UX/UI-дизайнер и веб-разработчик');
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'index, follow',
    );
    expect(document.head.querySelectorAll('link[rel="canonical"]').length).toBe(1);
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://startovaya-ploshadka.ru/about',
    );
    expect(document.head.querySelectorAll('meta[name="description"]').length).toBe(1);
    expect(document.head.querySelectorAll('meta[property="og:title"]').length).toBe(1);
    expect(document.head.querySelectorAll('meta[property="og:image"]').length).toBe(1);
    expect(document.head.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      'https://startovaya-ploshadka.ru/social/og-about.png',
    );
    expect(
      document.head.querySelector('meta[property="og:image:width"]')?.getAttribute('content'),
    ).toBe('1200');
    expect(
      document.head.querySelector('meta[property="og:image:height"]')?.getAttribute('content'),
    ).toBe('630');
    expect(document.head.querySelector('meta[property="og:image:alt"]')?.getAttribute('content')).toBe(
      'Ольга Кузнецова — UX/UI-дизайнер и веб-разработчик',
    );
    expect(document.head.querySelector('meta[name="twitter:card"]')?.getAttribute('content')).toBe(
      'summary_large_image',
    );
    expect(document.head.querySelectorAll(structuredDataSelector).length).toBe(1);

    const aboutStructuredData = JSON.parse(
      document.head.querySelector(structuredDataSelector)?.textContent ?? '{}',
    );
    expect(aboutStructuredData['@context']).toBe('https://schema.org');
    expect(aboutStructuredData['@type']).toBe('Person');
    expect(aboutStructuredData['name']).toBe('Ольга Кузнецова');
    expect(aboutStructuredData['address']).toBeUndefined();

    await router.navigateByUrl('/missing-page');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(document.title).toBe('Страница не найдена — Стартовая площадка');
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex, follow',
    );
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(document.head.querySelector('meta[property="og:url"]')).toBeNull();
    expect(document.head.querySelector('meta[property="og:image"]')).toBeNull();
    expect(document.head.querySelector('meta[name="twitter:image"]')).toBeNull();
    expect(document.head.querySelector('meta[name="twitter:card"]')?.getAttribute('content')).toBe(
      'summary',
    );
    expect(document.head.querySelector(structuredDataSelector)).toBeNull();
  });
});
