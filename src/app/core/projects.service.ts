import { computed, Injectable, signal } from '@angular/core';
import { PROJECTS } from '../data/projects';
import { AREA_ORDER, FilterId, Project } from '../models/project.model';

const SOFTWARE_PRIORITY = [
  'rallys-motos',
  'cb-colombia',
  'kafe-reloaded',
  'laundrox',
  'app-predicciones-mundial',
] as const;
const SOFTWARE_RANK = new Map<string, number>(SOFTWARE_PRIORITY.map((id, index) => [id, index]));

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  readonly projects: Project[] = PROJECTS;

  private readonly filterSignal = signal<FilterId>(AREA_ORDER[0]);
  readonly filter = this.filterSignal.asReadonly();

  private readonly expandedSignal = signal<string | null>(null);
  readonly expandedId = this.expandedSignal.asReadonly();

  readonly counts = computed<Record<FilterId, number>>(() => {
    const counts = {} as Record<FilterId, number>;
    for (const area of AREA_ORDER) {
      counts[area] = PROJECTS.filter((project) => project.areas.includes(area)).length;
    }
    return counts;
  });

  readonly availableFilters = computed<FilterId[]>(() => {
    const counts = this.counts();
    return AREA_ORDER.filter((area) => counts[area] > 0);
  });

  readonly filteredProjects = computed<Project[]>(() => {
    const current = this.filterSignal();
    const filtered = PROJECTS.filter((project) => project.areas.includes(current));
    if (current !== 'software') {
      return filtered;
    }
    return [...filtered].sort(
      (a, b) =>
        (SOFTWARE_RANK.get(a.id) ?? SOFTWARE_PRIORITY.length) -
        (SOFTWARE_RANK.get(b.id) ?? SOFTWARE_PRIORITY.length),
    );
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
