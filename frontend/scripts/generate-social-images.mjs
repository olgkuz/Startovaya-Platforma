import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const width = 1200;
const height = 630;
const outputDirectory = join('public', 'social');

const colors = {
  canvas: '#f7f4ec',
  surface: '#ffffff',
  ink: '#17202a',
  muted: '#626b78',
  primary: '#2447d8',
  primarySoft: '#e8edff',
  signal: '#f06449',
  line: '#dcd8cf',
};

const escapeXml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const svg = (content) =>
  Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <style>
        text { font-family: Arial, sans-serif; }
        .brand { font-size: 20px; font-weight: 700; letter-spacing: 1.6px; fill: ${colors.ink}; }
        .eyebrow { font-size: 18px; font-weight: 700; letter-spacing: 2.4px; fill: ${colors.primary}; }
        .title { font-weight: 700; fill: ${colors.ink}; }
        .description { font-size: 26px; fill: ${colors.muted}; }
        .mono { font-size: 16px; font-weight: 700; letter-spacing: 1.5px; fill: ${colors.muted}; }
      </style>
      ${content}
    </svg>
  `);

const brand = (x = 68, y = 68, light = false) => {
  const ink = light ? colors.surface : colors.ink;
  return `
    <circle cx="${x + 12}" cy="${y + 12}" r="10" fill="${colors.signal}"/>
    <path d="M${x + 12} ${y + 32}V${y + 58}H${x + 54}" fill="none" stroke="${colors.primary}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="${x + 78}" y="${y + 31}" font-family="Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="1.5" fill="${ink}">СТАРТОВАЯ / ПЛОЩАДКА</text>
  `;
};

const writeSvgCard = async (filename, content) => {
  await sharp(svg(content)).png({ compressionLevel: 9 }).toFile(join(outputDirectory, filename));
};

const writeCaseCard = async ({
  filename,
  source,
  titleLines,
  status,
  accent,
  screenshotPosition = 'centre',
  screenshotExtract,
}) => {
  const screenshotSource = sharp(source);
  if (screenshotExtract) {
    screenshotSource.extract(screenshotExtract);
  }
  const screenshot = await screenshotSource
    .resize(680, height, {
      fit: screenshotExtract ? 'fill' : 'cover',
      position: screenshotPosition,
    })
    .png()
    .toBuffer();
  const title = titleLines
    .map(
      (line, index) =>
        `<text class="title" x="62" y="${224 + index * 56}" font-size="42">${escapeXml(line)}</text>`,
    )
    .join('');

  const overlay = svg(`
    <rect width="520" height="630" fill="${colors.canvas}"/>
    <rect x="516" width="8" height="630" fill="${colors.primary}"/>
    ${brand(62, 54)}
    <text class="eyebrow" x="62" y="178">КЕЙС / UX/UI · ВЕБ-РАЗРАБОТКА</text>
    ${title}
    <rect x="62" y="470" width="190" height="44" rx="22" fill="${accent}"/>
    <text x="157" y="499" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="${colors.surface}">${escapeXml(status)}</text>
    <text class="mono" x="62" y="570">STARTOVAYA-PLOSHADKA.RU</text>
  `);

  await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: colors.canvas,
    },
  })
    .composite([
      { input: screenshot, left: 520, top: 0 },
      { input: overlay, left: 0, top: 0 },
    ])
    .png({ compressionLevel: 9 })
    .toFile(join(outputDirectory, filename));
};

await mkdir(outputDirectory, { recursive: true });

await writeSvgCard(
  'og-home.png',
  `
    <rect width="1200" height="630" fill="${colors.canvas}"/>
    <path d="M830 0H1200V630H690C770 525 804 410 804 282C804 178 782 84 748 0Z" fill="${colors.primarySoft}"/>
    <circle cx="1020" cy="142" r="72" fill="${colors.signal}"/>
    <path d="M880 228V452H1118" fill="none" stroke="${colors.primary}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="1118" cy="452" r="14" fill="${colors.ink}"/>
    <path d="M916 492C976 530 1045 548 1122 548" fill="none" stroke="${colors.line}" stroke-width="4" stroke-dasharray="12 14"/>
    ${brand()}
    <text class="eyebrow" x="70" y="190">САЙТЫ ДЛЯ МАЛОГО БИЗНЕСА</text>
    <text class="title" x="70" y="282" font-size="72">Ваш сайт —</text>
    <text class="title" x="70" y="364" font-size="72">от идеи до запуска</text>
    <text class="description" x="70" y="436">Исследование · дизайн · разработка · публикация</text>
    <text class="mono" x="70" y="560">STARTOVAYA-PLOSHADKA.RU</text>
  `,
);

await writeSvgCard(
  'og-about.png',
  `
    <rect width="1200" height="630" fill="${colors.canvas}"/>
    <rect x="695" width="505" height="630" fill="${colors.primary}"/>
    ${brand()}
    <text class="eyebrow" x="70" y="190">ОБО МНЕ</text>
    <text class="title" x="70" y="286" font-size="68">Ольга Кузнецова</text>
    <text class="description" x="70" y="354">UX/UI-дизайнер</text>
    <text class="description" x="70" y="396">и веб-разработчик</text>
    <text class="mono" x="70" y="560">ОТ СТРУКТУРЫ ДО ПУБЛИКАЦИИ</text>
    <path d="M796 128V508" stroke="#8fa2f1" stroke-width="3"/>
    ${[
      ['01', 'СИСТЕМЫ', 150],
      ['02', 'БИЗНЕС', 250],
      ['03', 'ИНТЕРФЕЙСЫ', 350],
      ['04', 'РАЗРАБОТКА', 450],
    ]
      .map(
        ([number, label, y]) => `
          <circle cx="796" cy="${y}" r="18" fill="${colors.signal}"/>
          <text x="842" y="${Number(y) + 7}" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="${colors.surface}">${number} / ${label}</text>
        `,
      )
      .join('')}
  `,
);

await writeSvgCard(
  'og-style-lab.png',
  `
    <rect width="1200" height="630" fill="${colors.canvas}"/>
    ${brand()}
    <text class="eyebrow" x="70" y="190">БЕСПЛАТНЫЙ ИНТЕРАКТИВ</text>
    <text class="title" x="70" y="282" font-size="66">Лаборатория</text>
    <text class="title" x="70" y="356" font-size="66">стиля сайта</text>
    <text class="description" x="70" y="424">Цвета · шрифты · композиция</text>
    <text class="mono" x="70" y="560">ПОПРОБУЙТЕ СОБРАТЬ ПЕРВЫЙ ЭКРАН</text>
    <rect x="716" y="90" width="414" height="450" rx="28" fill="${colors.surface}" stroke="${colors.line}" stroke-width="3"/>
    <rect x="758" y="138" width="72" height="72" rx="14" fill="#f4efe5"/>
    <rect x="842" y="138" width="72" height="72" rx="14" fill="#c8a77b"/>
    <rect x="926" y="138" width="72" height="72" rx="14" fill="#753f2f"/>
    <rect x="1010" y="138" width="72" height="72" rx="14" fill="#241e1a"/>
    <text x="758" y="274" font-family="Georgia, serif" font-size="42" fill="${colors.ink}">Заголовок</text>
    <rect x="758" y="306" width="280" height="12" rx="6" fill="${colors.line}"/>
    <rect x="758" y="334" width="220" height="12" rx="6" fill="${colors.line}"/>
    <rect x="758" y="388" width="166" height="54" rx="27" fill="${colors.primary}"/>
    <text x="841" y="422" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="${colors.surface}">Посмотреть</text>
    <circle cx="1062" cy="462" r="38" fill="${colors.signal}"/>
  `,
);

await Promise.all([
  writeCaseCard({
    filename: 'og-case-shower-glass.png',
    source: join('public', 'case-showerglass-assets', 'current', 'home-card-desktop.webp'),
    titleLines: ['Сайт для', 'производителя', 'душевых ограждений', 'на заказ'],
    status: 'РАБОЧИЙ САЙТ',
    accent: colors.signal,
    screenshotExtract: { left: 600, top: 0, width: 600, height: 630 },
  }),
  writeCaseCard({
    filename: 'og-case-shelter.png',
    source: join('public', 'case-shelter-assets', 'current', 'home-card-desktop.webp'),
    titleLines: ['Shelter — сервис', 'для приюта'],
    status: 'КОНЦЕПТ',
    accent: '#ef941e',
  }),
  writeCaseCard({
    filename: 'og-case-psychologist.png',
    source: join('public', 'case-psychologist-assets', 'current', 'home-card-desktop.webp'),
    titleLines: ['Сайт психолога', 'с записью', 'и рабочим', 'кабинетом'],
    status: 'В РАЗРАБОТКЕ',
    accent: '#426b56',
  }),
  writeCaseCard({
    filename: 'og-case-artist.png',
    source: join('public', 'case-artist-assets', 'current', 'home-card-desktop.webp'),
    titleLines: ['Сайт-портфолио', 'художницы с', 'каталогом картин'],
    status: 'В РАЗРАБОТКЕ',
    accent: '#21858c',
  }),
]);

console.log('Созданы социальные изображения: 7.');
