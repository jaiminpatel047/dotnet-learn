import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Track } from '../content/catalog';
import { LanguageService } from '../core/language.service';
import { ProgressService } from '../core/progress.service';
import { SeoService } from '../core/seo.service';
import { siteName } from '../core/site';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class Home {
  readonly track = input.required<Track>();

  protected readonly language = inject(LanguageService);
  protected readonly progress = inject(ProgressService);

  protected readonly search = signal('');
  protected readonly levelId = signal('all');

  protected readonly done = computed(() => this.progress.count(this.track().entries));

  constructor() {
    const seo = inject(SeoService);

    effect(() => {
      const { heading, intro, entries, path } = this.track();
      const title = `${heading.en} - ${siteName}`;
      const description = `${intro.en} ${entries.length} free lessons in English and Gujarati.`;

      seo.set({
        title,
        description,
        path,
        data: { '@type': 'WebSite', name: siteName, headline: heading.en, inLanguage: ['en', 'gu'] },
      });
    });
  }

  protected readonly rows = computed(() => {
    const term = this.search().trim().toLowerCase();

    return this.track().entries.filter(
      ({ level, lesson }) =>
        (this.levelId() === 'all' || level.id === this.levelId()) &&
        [lesson.title.en, lesson.title.gu, lesson.summary.en, lesson.summary.gu].some((value) =>
          value.toLowerCase().includes(term),
        ),
    );
  });
}
