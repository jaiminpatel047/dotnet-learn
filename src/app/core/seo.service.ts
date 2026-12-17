import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { siteName, siteUrl } from './site';

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article' | 'profile';
  data?: object;
  hidden?: boolean;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly document = inject(DOCUMENT);

  set(page: PageSeo): void {
    const description = page.description.replace(/\*\*|`/g, '');

    this.title.setTitle(page.title);
    this.tag('name', 'description', description);
    this.tag('name', 'robots', page.hidden ? 'noindex' : 'index, follow, max-image-preview:large');
    this.tag('property', 'og:site_name', siteName);
    this.tag('property', 'og:type', page.type ?? 'website');
    this.tag('property', 'og:title', page.title);
    this.tag('property', 'og:description', description);
    this.tag('name', 'twitter:card', 'summary_large_image');
    this.tag('name', 'twitter:title', page.title);
    this.tag('name', 'twitter:description', description);

    if (siteUrl) {
      const url = siteUrl + (page.path || '/');
      this.tag('property', 'og:url', url);
      this.tag('property', 'og:image', siteUrl + '/og-image.png');
      this.canonical(url);
    }

    this.structuredData(page.data);
  }

  private tag(attribute: 'name' | 'property', key: string, content: string): void {
    this.meta.updateTag({ [attribute]: key, content }, `${attribute}="${key}"`);
  }

  private canonical(url: string): void {
    let link = this.document.head.querySelector('link[rel="canonical"]');

    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }

    link.setAttribute('href', url);
  }

  private structuredData(data?: object): void {
    this.document.head.querySelector('script[type="application/ld+json"]')?.remove();

    if (!data) {
      return;
    }

    const script = this.document.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
    this.document.head.appendChild(script);
  }
}
