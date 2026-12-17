import { DOCUMENT, Injectable, afterNextRender, effect, inject, signal } from '@angular/core';
import { Text } from '../content/models';
import { richText } from './format';
import { load, save } from './storage';

export type ViewLanguage = 'en' | 'gu';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly state = signal<ViewLanguage>('en');
  private readonly document = inject(DOCUMENT);

  readonly current = this.state.asReadonly();

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.state();
    });

    afterNextRender(() => {
      if (load<string>('language', 'en') === 'gu') {
        this.state.set('gu');
      }
    });
  }

  select(language: ViewLanguage): void {
    this.state.set(language);
    save('language', language);
  }

  plain(text: Text): string {
    return this.current() === 'gu' ? text.gu : text.en;
  }

  html(text: Text): string {
    return richText(this.plain(text));
  }
}
