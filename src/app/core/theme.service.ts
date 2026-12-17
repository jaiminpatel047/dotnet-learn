import { DOCUMENT, Injectable, afterNextRender, inject, signal } from '@angular/core';
import { load, save } from './storage';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly state = signal<Theme>('light');
  private readonly document = inject(DOCUMENT);

  readonly current = this.state.asReadonly();

  constructor() {
    afterNextRender(() => {
      this.state.set(this.initialTheme());
      this.apply();
    });
  }

  toggle(): void {
    this.state.update((theme) => (theme === 'dark' ? 'light' : 'dark'));
    save('theme', this.state());
    this.apply();
  }

  private apply(): void {
    this.document.documentElement.dataset['theme'] = this.state();
  }

  private initialTheme(): Theme {
    const saved = load<string>('theme', '');

    if (saved === 'dark' || saved === 'light') {
      return saved;
    }

    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
