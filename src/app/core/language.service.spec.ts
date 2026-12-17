import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LanguageService } from './language.service';

describe('LanguageService', () => {
  beforeEach(() => localStorage.clear());

  function create(): LanguageService {
    TestBed.configureTestingModule({});
    return TestBed.inject(LanguageService);
  }

  it('starts in English so the server and browser first render match', () => {
    localStorage.setItem('dotnet-learn.language', JSON.stringify('gu'));

    expect(create().current()).toBe('en');
  });

  it('picks the saved language after the first render', () => {
    localStorage.setItem('dotnet-learn.language', JSON.stringify('gu'));
    const service = create();

    TestBed.inject(ApplicationRef).tick();

    expect(service.current()).toBe('gu');
  });

  it('saves the choice and picks the matching text', () => {
    const service = create();

    service.select('gu');

    expect(service.current()).toBe('gu');
    expect(localStorage.getItem('dotnet-learn.language')).toBe('"gu"');
    expect(service.plain({ en: 'Hello', gu: 'નમસ્તે' })).toBe('નમસ્તે');
  });

  it('updates the page lang attribute', () => {
    const service = create();

    service.select('gu');
    TestBed.tick();

    expect(document.documentElement.lang).toBe('gu');
  });
});

