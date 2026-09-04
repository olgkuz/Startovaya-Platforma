import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import {
  SEO_ROUTE_DATA_KEY,
  SITE_LOCALE,
  SITE_NAME,
  SITE_ORIGIN,
  SeoRouteData,
} from './seo.models';
import type { JsonLdObject } from './structured-data.models';

const STRUCTURED_DATA_SELECTOR =
  'script[type="application/ld+json"][data-seo-structured-data="route"]';

@Injectable({ providedIn: 'root' })
export class SeoService extends TitleStrategy {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const seo = this.findSeoData(snapshot);

    if (!seo) {
      this.setStructuredData(null);
      return;
    }

    this.title.setTitle(seo.title);
    this.setMeta('name', 'description', seo.description);
    this.setMeta('name', 'robots', seo.robots);
    this.setMeta('property', 'og:locale', SITE_LOCALE);
    this.setMeta('property', 'og:site_name', SITE_NAME);
    this.setMeta('property', 'og:type', seo.openGraphType ?? 'website');
    this.setMeta('property', 'og:title', seo.title);
    this.setMeta('property', 'og:description', seo.description);
    this.setMeta('name', 'twitter:card', seo.imagePath ? 'summary_large_image' : 'summary');
    this.setMeta('name', 'twitter:title', seo.title);
    this.setMeta('name', 'twitter:description', seo.description);

    if (seo.canonicalPath) {
      const canonicalUrl = this.absoluteUrl(seo.canonicalPath);
      this.setCanonical(canonicalUrl);
      this.setMeta('property', 'og:url', canonicalUrl);
    } else {
      this.removeCanonical();
      this.removeMeta('property', 'og:url');
    }

    if (seo.imagePath) {
      const imageUrl = this.absoluteUrl(seo.imagePath);
      const imageAlt = seo.imageAlt ?? seo.title;
      this.setMeta('property', 'og:image', imageUrl);
      this.setMeta('property', 'og:image:secure_url', imageUrl);
      this.setMeta('property', 'og:image:type', 'image/png');
      this.setMeta('property', 'og:image:width', '1200');
      this.setMeta('property', 'og:image:height', '630');
      this.setMeta('property', 'og:image:alt', imageAlt);
      this.setMeta('name', 'twitter:image', imageUrl);
      this.setMeta('name', 'twitter:image:alt', imageAlt);
    } else {
      this.removeMeta('property', 'og:image');
      this.removeMeta('property', 'og:image:secure_url');
      this.removeMeta('property', 'og:image:type');
      this.removeMeta('property', 'og:image:width');
      this.removeMeta('property', 'og:image:height');
      this.removeMeta('property', 'og:image:alt');
      this.removeMeta('name', 'twitter:image');
      this.removeMeta('name', 'twitter:image:alt');
    }

    this.setStructuredData(seo.structuredData ?? null);
  }

  private findSeoData(snapshot: RouterStateSnapshot): SeoRouteData | null {
    let route = snapshot.root;

    while (route.firstChild) {
      route = route.firstChild;
    }

    return (route.data[SEO_ROUTE_DATA_KEY] as SeoRouteData | undefined) ?? null;
  }

  private setMeta(attribute: 'name' | 'property', key: string, content: string): void {
    const selector = `${attribute}='${key}'`;
    this.meta.updateTag({ [attribute]: key, content }, selector);

    const tags = this.document.head.querySelectorAll<HTMLMetaElement>(
      `meta[${attribute}="${key}"]`,
    );
    Array.from(tags)
      .slice(1)
      .forEach((tag) => tag.remove());
  }

  private removeMeta(attribute: 'name' | 'property', key: string): void {
    this.document.head
      .querySelectorAll<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
      .forEach((tag) => tag.remove());
  }

  private setCanonical(url: string): void {
    const links = Array.from(
      this.document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'),
    );
    const canonical = links[0] ?? this.document.createElement('link');

    canonical.setAttribute('rel', 'canonical');
    canonical.setAttribute('href', url);

    if (!canonical.parentNode) {
      this.document.head.appendChild(canonical);
    }

    links.slice(1).forEach((link) => link.remove());
  }

  private removeCanonical(): void {
    this.document.head
      .querySelectorAll<HTMLLinkElement>('link[rel="canonical"]')
      .forEach((link) => link.remove());
  }

  private setStructuredData(data: JsonLdObject | null): void {
    const scripts = Array.from(
      this.document.head.querySelectorAll<HTMLScriptElement>(STRUCTURED_DATA_SELECTOR),
    );

    if (!data) {
      scripts.forEach((script) => script.remove());
      return;
    }

    const script = scripts[0] ?? this.document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-structured-data', 'route');
    script.textContent = JSON.stringify(data).replaceAll('<', '\\u003c');

    if (!script.parentNode) {
      this.document.head.appendChild(script);
    }

    scripts.slice(1).forEach((duplicate) => duplicate.remove());
  }

  private absoluteUrl(path: `/${string}`): string {
    return new URL(path, SITE_ORIGIN).toString();
  }
}
