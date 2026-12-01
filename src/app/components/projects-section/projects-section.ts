import { Component, computed, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { ProjectsService } from '../../core/projects.service';
import { FilterId, Project } from '../../models/project.model';
import { ProjectCardComponent } from '../project-card/project-card';
import { ProjectDetailComponent } from '../project-detail/project-detail';

interface FilterView {
  id: FilterId;
  label: string;
  count: number;
}

@Component({
  selector: 'app-projects-section',
  imports: [ProjectCardComponent, ProjectDetailComponent],
  templateUrl: './projects-section.html',
  styleUrl: './projects-section.scss',
})
export class ProjectsSectionComponent {
  private readonly i18n = inject(I18nService);
  private readonly projectsService = inject(ProjectsService);

  readonly dict = this.i18n.dict;
  readonly filter = this.projectsService.filter;
  readonly projects = this.projectsService.filteredProjects;
  readonly resultCount = this.projectsService.resultCount;

  readonly filters = computed<FilterView[]>(() => {
    const labels = this.dict().projects.filters;
    const counts = this.projectsService.counts();
    return this.projectsService.availableFilters().map((id) => ({
      id,
      label: labels[id],
      count: counts[id],
    }));
  });

  readonly expanded = computed<Project | undefined>(() => {
    const id = this.projectsService.expandedId();
    return id ? this.projectsService.projects.find((project) => project.id === id) : undefined;
  });

  setFilter(id: FilterId): void {
    this.projectsService.setFilter(id);
  }
}
