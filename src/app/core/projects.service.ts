import { computed, Injectable, signal } from '@angular/core';
import { PROJECTS } from '../data/projects';
import { ALL_FILTER, AREA_ORDER, FilterId, Project } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  readonly projects: Project[] = PROJECTS;

  private readonly filterSignal = signal<FilterId>(ALL_FILTER);
  readonly filter = this.filterSignal.asReadonly();

  private readonly expandedSignal = signal<string | null>(null);
  readonly expandedId = this.expandedSignal.asReadonly();

  readonly counts = computed<Record<FilterId, number>>(() => {
    const counts = { all: PROJECTS.length } as Record<FilterId, number>;
    for (const area of AREA_ORDER) {
      counts[area] = PROJECTS.filter((project) => project.areas.includes(area)).length;
    }
    return counts;
  });

  readonly availableFilters = computed<FilterId[]>(() => {
    const counts = this.counts();
    return [ALL_FILTER, ...AREA_ORDER.filter((area) => counts[area] > 0)];
  });

  readonly filteredProjects = computed<Project[]>(() => {
    const current = this.filterSignal();
    if (current === ALL_FILTER) {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.areas.includes(current));
  });

  readonly resultCount = computed(() => this.filteredProjects().length);

  setFilter(filter: FilterId): void {
    this.filterSignal.set(filter);
  }

  toggleExpanded(id: string): void {
    this.expandedSignal.update((current) => (current === id ? null : id));
  }

  expand(id: string): void {
    this.expandedSignal.set(id);
  }

  collapse(): void {
    this.expandedSignal.set(null);
  }
}
