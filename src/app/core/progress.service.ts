import { Injectable, afterNextRender, signal } from '@angular/core';
import { LessonEntry } from '../content/catalog';
import { load, save } from './storage';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly completed = signal<ReadonlySet<string>>(new Set());

  constructor() {
    afterNextRender(() => {
      const saved = load<unknown>('completed', []);

      if (Array.isArray(saved)) {
        this.completed.set(new Set(saved.filter((item): item is string => typeof item === 'string')));
      }
    });
  }

  isDone(slug: string): boolean {
    return this.completed().has(slug);
  }

  count(entries: LessonEntry[]): number {
    return entries.filter((e) => this.isDone(e.lesson.slug)).length;
  }

  toggle(slug: string): void {
    this.completed.update((current) => {
      const next = new Set(current);

      if (!next.delete(slug)) {
        next.add(slug);
      }

      return next;
    });
    save('completed', [...this.completed()]);
  }
}
