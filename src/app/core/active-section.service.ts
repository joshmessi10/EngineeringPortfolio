import { Injectable, signal } from '@angular/core';

export const SECTION_IDS = ['home', 'projects', 'experience', 'skills', 'contact'] as const;
export type SectionId = (typeof SECTION_IDS)[number];

@Injectable({ providedIn: 'root' })
export class ActiveSectionService {
  private readonly activeSignal = signal<SectionId>('home');
  readonly active = this.activeSignal.asReadonly();

  private observer?: IntersectionObserver;
  private initialized = false;

  init(): void {
    if (this.initialized || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }
    this.initialized = true;

    const targets = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (element): element is HTMLElement => element !== null,
    );

    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (top) {
          this.activeSignal.set(top.target.id as SectionId);
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.2, 0.5, 0.8] },
    );

    targets.forEach((target) => this.observer?.observe(target));
  }

  scrollTo(id: SectionId | string): void {
    if (typeof document === 'undefined') {
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  destroy(): void {
    this.observer?.disconnect();
    this.observer = undefined;
    this.initialized = false;
  }
}
