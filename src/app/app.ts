import { Component, ElementRef, afterRenderEffect, computed, inject, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { courses } from './content/courses';
import { LanguageService, ViewLanguage } from './core/language.service';
import { ThemeService } from './core/theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class App {
  protected readonly language = inject(LanguageService);
  protected readonly theme = inject(ThemeService);
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects.split(/[?#]/)[0]),
    ),
    { initialValue: '' },
  );

  protected readonly courses = courses.map((item) => ({ path: '/' + item.path, label: item.label }));

  protected readonly course = computed(
    () => this.courses.slice(1).find((c) => this.url() === c.path || this.url().startsWith(c.path + '/'))?.path ?? '/',
  );
  protected readonly isHome = computed(() => this.courses.some((c) => c.path === this.url()));

  private readonly tabs = viewChild<ElementRef<HTMLElement>>('tabs');

  constructor() {
    afterRenderEffect(() => {
      this.url();
      const nav = this.tabs()?.nativeElement;
      const active = nav?.querySelector<HTMLElement>('a.active');

      if (nav && active) {
        nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
      }
    });
  }

  protected readonly options: { value: ViewLanguage; label: string }[] = [
    { value: 'en', label: 'English' },
    { value: 'gu', label: 'ગુજરાતી' },
  ];
}
