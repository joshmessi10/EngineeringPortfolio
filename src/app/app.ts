import { afterNextRender, Component, effect, inject } from '@angular/core';
import { ActiveSectionService } from './core/active-section.service';
import { I18nService } from './core/i18n.service';
import { ContactComponent } from './components/contact/contact';
import { ExperienceTimelineComponent } from './components/experience-timeline/experience-timeline';
import { FocusAreasComponent } from './components/focus-areas/focus-areas';
import { FooterComponent } from './components/footer/footer';
import { HeroComponent } from './components/hero/hero';
import { NavbarComponent } from './components/navbar/navbar';
import { ProjectsSectionComponent } from './components/projects-section/projects-section';
import { SkillsGridComponent } from './components/skills-grid/skills-grid';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    HeroComponent,
    FocusAreasComponent,
    ProjectsSectionComponent,
    ExperienceTimelineComponent,
    SkillsGridComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly i18n = inject(I18nService);
  private readonly activeSection = inject(ActiveSectionService);

  readonly dict = this.i18n.dict;

  constructor() {
    afterNextRender(() => this.activeSection.init());

    effect(() => {
      const meta = this.dict().meta;
      if (typeof document !== 'undefined') {
        document.title = meta.title;
        const description = document.querySelector('meta[name="description"]');
        if (description) {
          description.setAttribute('content', meta.description);
        }
      }
    });
  }
}
