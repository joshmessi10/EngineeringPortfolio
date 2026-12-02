import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { I18nService } from './core/i18n.service';

describe('Portfolio verification', () => {
  it('renders the requested catalog, hero, contact and project detail content', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const text = (selector: string) => el.querySelector(selector)?.textContent?.trim() ?? '';

    expect(el.querySelector('.hero-card img')).toBeNull();
    expect(text('.monogram')).toContain('JL');
    expect(el.querySelectorAll('.hero-meta .meta-chip').length).toBe(4);
    expect(text('.contact-copy h2')).toBe('Construyamos algo con impacto real.');
    expect(el.querySelectorAll('.contact-copy .btn svg').length).toBe(1);
    expect(el.querySelectorAll('.contact-row .row-icon').length).toBe(3);
    expect(el.querySelectorAll('.nav-social a').length).toBe(3);

    const filterCounts = [...el.querySelectorAll('.filters button .count')].map((node) =>
      node.textContent?.trim(),
    );
    expect(filterCounts).toEqual(['8', '4', '5']);

    const titles = [...el.querySelectorAll('.project-grid .card-title')].map((node) =>
      node.textContent?.trim(),
    );
    expect(titles.slice(0, 5)).toEqual([
      "Rally's Motos",
      'CB Colombia SAS',
      'KAFE Reloaded',
      'Laundrox',
      'AppPrediccionesMundial',
    ]);
    expect(titles).toHaveLength(8);

    const details = el.querySelector('.project-grid .details') as HTMLButtonElement;
    details.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(text('.role .role-text')).toContain('Desarrollador frontend');
    expect(el.querySelectorAll('.role .detail-list li').length).toBeGreaterThanOrEqual(3);
    expect(el.querySelectorAll('.role .applied-skills .chip').length).toBeGreaterThanOrEqual(4);
    expect(text('.objectives h3')).toBe('Objetivos del proyecto');
    expect(text('.metrics h3')).toBe('Métricas e impacto');
    expect(el.querySelectorAll('.gallery').length).toBe(1);

    const i18n = TestBed.inject(I18nService);
    i18n.setLang('en');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(text('.role .role-text')).toContain('Frontend developer');
    expect(text('.objectives h3')).toBe('Project objectives');
    expect(text('.metrics h3')).toBe('Metrics & impact');
    expect(document.documentElement.lang).toBe('en');
  });
});
