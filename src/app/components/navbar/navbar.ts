import { Component, computed, inject, signal } from '@angular/core';
import { ActiveSectionService, SectionId } from '../../core/active-section.service';
import { I18nService } from '../../core/i18n.service';
import { Lang } from '../../i18n/dictionary.types';

interface NavLink {
  id: SectionId;
  label: string;
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  private readonly i18n = inject(I18nService);
  private readonly activeSection = inject(ActiveSectionService);

  readonly dict = this.i18n.dict;
  readonly lang = this.i18n.lang;
  readonly active = this.activeSection.active;
  readonly menuOpen = signal(false);

  readonly links = computed<NavLink[]>(() => {
    const nav = this.dict().nav;
    return [
      { id: 'home', label: nav.home },
      { id: 'projects', label: nav.projects },
      { id: 'experience', label: nav.experience },
      { id: 'skills', label: nav.skills },
      { id: 'contact', label: nav.contact },
    ];
  });

  setLang(lang: Lang): void {
    this.i18n.setLang(lang);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  go(id: SectionId, event: Event): void {
    event.preventDefault();
    this.menuOpen.set(false);
    this.activeSection.scrollTo(id);
  }
}
