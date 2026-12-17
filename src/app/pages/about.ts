import { Component, inject } from '@angular/core';
import { articles, experience, gallery, profile, projects, story, technologies } from '../content/creator';
import { LanguageService } from '../core/language.service';
import { SeoService } from '../core/seo.service';
import { siteName } from '../core/site';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
})
export class About {
  protected readonly language = inject(LanguageService);

  protected readonly profile = profile;
  protected readonly story = story;
  protected readonly gallery = gallery;
  protected readonly technologies = technologies;
  protected readonly experience = experience;
  protected readonly projects = projects;
  protected readonly articles = articles;

  constructor() {
    inject(SeoService).set({
      title: `About ${profile.name}, creator of ${siteName}`,
      description: `${profile.name}, ${profile.role.en} from Ahmedabad, Gujarat, created ${siteName}.`,
      path: '/about',
      type: 'profile',
      data: {
        '@type': 'Person',
        name: profile.name,
        jobTitle: profile.role.en,
        sameAs: profile.links.slice(0, 3).map((link) => link.url),
      },
    });
  }
}
