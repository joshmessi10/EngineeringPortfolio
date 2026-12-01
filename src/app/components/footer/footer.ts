import { Component, computed, inject } from '@angular/core';
import { ActiveSectionService, SectionId } from '../../core/active-section.service';
import { I18nService } from '../../core/i18n.service';
import { PROFILE } from '../../data/profile';

interface FooterLink {
  id: SectionId;
  label: string;
}

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  private readonly i18n = inject(I18nService);
  private readonly activeSection = inject(ActiveSectionService);

  readonly dict = this.i18n.dict;
  readonly profile = PROFILE;
  readonly year = new Date().getFullYear();

  readonly links = computed<FooterLink[]>(() => {
    const nav = this.dict().nav;
    return [
      { id: 'home', label: nav.home },
      { id: 'projects', label: nav.projects },
      { id: 'experience', label: nav.experience },
      { id: 'skills', label: nav.skills },
      { id: 'contact', label: nav.contact },
    ];
  });

  go(id: SectionId, event: Event): void {
    event.preventDefault();
    this.activeSection.scrollTo(id);
  }

  toTop(): void {
    this.activeSection.scrollTo('home');
  }
}
