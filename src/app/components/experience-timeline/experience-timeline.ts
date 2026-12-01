import { Component, computed, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { EXPERIENCE } from '../../data/experience';
import { ExperienceKind } from '../../models/experience.model';

interface ExperienceView {
  id: string;
  kind: ExperienceKind;
  period: string;
  title: string;
  org: string;
  description: string;
  bullets: string[];
  note?: string;
  link?: { label: string; url: string };
}

@Component({
  selector: 'app-experience-timeline',
  templateUrl: './experience-timeline.html',
  styleUrl: './experience-timeline.scss',
})
export class ExperienceTimelineComponent {
  private readonly i18n = inject(I18nService);

  readonly dict = this.i18n.dict;

  readonly entries = computed<ExperienceView[]>(() => {
    const texts = this.dict().experience.entries;
    return EXPERIENCE.map((entry) => {
      const text = texts[entry.id];
      return {
        id: entry.id,
        kind: entry.kind,
        link: entry.link,
        period: text.period,
        title: text.title,
        org: text.org,
        description: text.description,
        bullets: text.bullets,
        note: text.note,
      };
    });
  });
}
