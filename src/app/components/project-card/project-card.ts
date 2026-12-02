import { Component, computed, inject, input } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { ProjectsService } from '../../core/projects.service';
import { Project } from '../../models/project.model';

const LANGUAGE_ONLY = new Set([
  'Python',
  'Java',
  'JavaScript',
  'TypeScript',
  'C',
  'C++',
  'C/C++',
  'C#',
  'Kotlin',
  'Java/Kotlin',
  'HTML5',
  'CSS3',
  'SQL',
]);

@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
})
export class ProjectCardComponent {
  private readonly i18n = inject(I18nService);
  private readonly projectsService = inject(ProjectsService);

  readonly project = input.required<Project>();
  readonly dict = this.i18n.dict;

  readonly content = computed(() => this.dict().projectContent[this.project().id]);
  readonly typeClass = computed(() => `badge type-${this.project().type}`);
  readonly statusClass = computed(() => `badge status-${this.project().status}`);

  private readonly techPool = computed(() => {
    const filtered = this.project().tech.filter((item) => !LANGUAGE_ONLY.has(item));
    return filtered.length ? filtered : this.project().tech;
  });

  readonly featuredTech = computed(() => this.techPool().slice(0, 6));
  readonly extraTech = computed(() =>
    Math.max(0, this.techPool().length - this.featuredTech().length),
  );

  open(): void {
    this.projectsService.expand(this.project().id);
  }
}
