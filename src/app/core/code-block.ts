import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { CodeLanguage } from '../content/catalog';
import { highlight } from './format';
import { LanguageService } from './language.service';

@Component({
  selector: 'app-code-block',
  template: `
    <div class="code-block">
      <button type="button" class="copy" (click)="copy()">{{ label() }}</button>
      <span class="visually-hidden" role="status">{{ status() }}</span>
      <pre><code [innerHTML]="html()"></code></pre>
    </div>
    @if (output()) {
      <div class="output">
        <span>Output</span>
        <pre>{{ output() }}</pre>
      </div>
    }
  `,
})
export class CodeBlock {
  readonly code = input.required<string>();
  readonly output = input<string>();
  readonly language = input<CodeLanguage>('csharp');

  private readonly view = inject(LanguageService);
  private timer: ReturnType<typeof setTimeout> | undefined;

  protected readonly html = computed(() => highlight(this.code(), this.language()));
  protected readonly state = signal<'idle' | 'copied' | 'failed'>('idle');

  protected readonly label = computed(() =>
    this.view.plain(
      this.state() === 'copied'
        ? { en: 'Copied', gu: 'કૉપિ થયું' }
        : this.state() === 'failed'
          ? { en: 'Copy failed', gu: 'કૉપિ ન થયું' }
          : { en: 'Copy', gu: 'કૉપિ' },
    ),
  );
  protected readonly status = computed(() => (this.state() === 'idle' ? '' : this.label()));

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.code());
      this.state.set('copied');
    } catch {
      this.state.set('failed');
    }

    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.state.set('idle'), 1500);
  }
}
