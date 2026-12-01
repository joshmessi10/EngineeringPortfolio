import { Component, inject, signal } from '@angular/core';
import { ActiveSectionService, SectionId } from '../../core/active-section.service';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent {
  private readonly i18n = inject(I18nService);
  private readonly activeSection = inject(ActiveSectionService);

  readonly dict = this.i18n.dict;
  readonly photoBroken = signal(false);

  go(id: SectionId, event: Event): void {
    event.preventDefault();
    this.activeSection.scrollTo(id);
  }
}
