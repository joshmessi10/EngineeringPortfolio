import { Component, computed, inject, input } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { ProjectsService } from '../../core/projects.service';
import { Project } from '../../models/project.model';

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
  readonly previewTech = computed(() => this.project().tech.slice(0, 4));
  readonly extraTech = computed(() =>
    Math.max(0, this.project().tech.length - this.previewTech().length),
  );

  open(): void {
    this.projectsService.expand(this.project().id);
  }
}
