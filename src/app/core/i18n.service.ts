import { computed, effect, Injectable, signal } from '@angular/core';
import { EN } from '../i18n/en';
import { ES } from '../i18n/es';
import { Dictionary, Lang } from '../i18n/dictionary.types';

const STORAGE_KEY = 'jl-portfolio-lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly langSignal = signal<Lang>(this.initialLang());
  readonly lang = this.langSignal.asReadonly();
  readonly dict = computed<Dictionary>(() => (this.langSignal() === 'en' ? EN : ES));

  constructor() {
    effect(() => {
      const lang = this.langSignal();
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        /* storage unavailable */
      }
      if (typeof document !== 'undefined') {
        document.documentElement.lang = lang;
      }
    });
  }

  setLang(lang: Lang): void {
    this.langSignal.set(lang);
  }

  toggle(): void {
    this.langSignal.update((current) => (current === 'es' ? 'en' : 'es'));
  }

  private initialLang(): Lang {
    if (typeof window === 'undefined') {
      return 'es';
    }
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'es' || stored === 'en') {
        return stored;
      }
    } catch {
      /* storage unavailable */
    }
    return 'es';
  }
}
