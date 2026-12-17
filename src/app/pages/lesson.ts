import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Track } from '../content/catalog';
import { courseLabel } from '../content/courses';
import { CodeBlock } from '../core/code-block';
import { LanguageService } from '../core/language.service';
import { ProgressService } from '../core/progress.service';
import { SeoService } from '../core/seo.service';
import { siteName } from '../core/site';

@Component({
  selector: 'app-lesson',
  imports: [RouterLink, CodeBlock],
  templateUrl: './lesson.html',
})
export class LessonPage {
  readonly slug = input.required<string>();
  readonly track = input.required<Track>();

  protected readonly language = inject(LanguageService);
  protected readonly progress = inject(ProgressService);
  protected readonly menuOpen = signal(false);

  protected readonly entries = computed(() => this.track().entries);
  protected readonly index = computed(() => this.entries().findIndex((e) => e.lesson.slug === this.slug()));
  protected readonly entry = computed(() => this.entries()[this.index()]);
  protected readonly previous = computed(() => (this.index() > 0 ? this.entries()[this.index() - 1] : undefined));
  protected readonly next = computed(() => (this.index() >= 0 ? this.entries()[this.index() + 1] : undefined));

  constructor() {
    const seo = inject(SeoService);

    effect(() => {
      this.menuOpen.set(false);

      const entry = this.entry();
      const course = courseLabel(this.track().id);
      const path = `${this.track().path}/lesson/${this.slug()}`;

      if (!entry) {
        seo.set({ title: `Lesson not found - ${siteName}`, description: 'Lesson not found.', path, hidden: true });
        return;
      }

      const { title, summary } = entry.lesson;

      seo.set({
        title: `${title.en} - ${course} Tutorial - ${siteName}`,
        description: `${summary.en} Explained in English and Gujarati with examples.`,
        path,
        type: 'article',
        data: {
          '@type': 'TechArticle',
          headline: title.en,
          description: summary.en,
          inLanguage: ['en', 'gu'],
          author: { '@type': 'Person', name: 'Jaimin Patel' },
        },
      });
    });
  }
}
