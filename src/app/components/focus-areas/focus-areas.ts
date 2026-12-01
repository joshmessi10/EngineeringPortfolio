import { Component, computed, inject } from '@angular/core';
import { ActiveSectionService } from '../../core/active-section.service';
import { I18nService } from '../../core/i18n.service';
import { ProjectsService } from '../../core/projects.service';
import { AREA_ORDER, AreaId } from '../../models/project.model';

interface FocusAreaView {
  id: AreaId;
  index: string;
  title: string;
  description: string;
  count: number;
}

@Component({
  selector: 'app-focus-areas',
  templateUrl: './focus-areas.html',
  styleUrl: './focus-areas.scss',
})
export class FocusAreasComponent {
  private readonly i18n = inject(I18nService);
  private readonly projectsService = inject(ProjectsService);
  private readonly activeSection = inject(ActiveSectionService);

  readonly dict = this.i18n.dict;

  readonly areas = computed<FocusAreaView[]>(() => {
    const counts = this.projectsService.counts();
    const labels = this.dict().focus.areas;
    return AREA_ORDER.filter((id) => counts[id] > 0).map((id, index) => ({
      id,
      index: String(index + 1).padStart(2, '0'),
      title: labels[id].title,
      description: labels[id].description,
      count: counts[id],
    }));
  });

  select(id: AreaId): void {
    this.projectsService.setFilter(id);
    this.activeSection.scrollTo('projects');
  }
}
