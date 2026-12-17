import { TestBed } from '@angular/core/testing';
import { ProgressService } from './progress.service';

describe('ProgressService', () => {
  beforeEach(() => localStorage.clear());

  it('marks a lesson done, then undone', () => {
    const progress = TestBed.inject(ProgressService);

    progress.toggle('intro');
    expect(progress.isDone('intro')).toBe(true);

    progress.toggle('intro');
    expect(progress.isDone('intro')).toBe(false);
  });

  it('saves finished lessons as a list', () => {
    const progress = TestBed.inject(ProgressService);

    progress.toggle('a');
    progress.toggle('b');

    expect(JSON.parse(localStorage.getItem('dotnet-learn.completed') ?? '[]')).toEqual(['a', 'b']);
  });

  it('counts only the lessons of the given track', () => {
    const progress = TestBed.inject(ProgressService);
    progress.toggle('a');

    const entries = [{ lesson: { slug: 'a' } }, { lesson: { slug: 'b' } }] as never[];

    expect(progress.count(entries)).toBe(1);
  });
});
