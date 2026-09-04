import { RenderMode, ServerRoute } from '@angular/ssr';

const prerenderPaths = [
  '',
  'about',
  'style-lab',
  'cases/shower-glass',
  'cases/shelter',
  'cases/psychologist',
  'cases/artist',
  'privacy',
  'consent',
] as const;

export const serverRoutes: ServerRoute[] = [
  ...prerenderPaths.map(
    (path): ServerRoute => ({
      path,
      renderMode: RenderMode.Prerender,
    }),
  ),
  {
    path: '**',
    renderMode: RenderMode.Client,
  },
];
