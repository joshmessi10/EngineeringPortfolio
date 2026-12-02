import { Component, computed, effect, inject, input, OnDestroy, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { ProjectsService } from '../../core/projects.service';
import { PROJECT_ROLES } from '../../data/project-roles';
import { GalleryText } from '../../i18n/dictionary.types';
import { Project } from '../../models/project.model';
import { LightboxComponent } from '../lightbox/lightbox';
import { ProjectImageComponent } from '../project-image/project-image';

@Component({
  selector: 'app-project-detail',
  imports: [ProjectImageComponent, LightboxComponent],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetailComponent implements OnDestroy {
  private readonly i18n = inject(I18nService);
  private readonly projectsService = inject(ProjectsService);

  readonly project = input.required<Project>();
  readonly dict = this.i18n.dict;
  readonly lightboxIndex = signal<number | null>(null);

  readonly content = computed(() => this.dict().projectContent[this.project().id]);
  readonly roleContent = computed(() => PROJECT_ROLES[this.project().id][this.i18n.lang()]);
  readonly sections = computed(() => this.dict().projects.sections);
  readonly typeClass = computed(() => `badge type-${this.project().type}`);
  readonly statusClass = computed(() => `badge status-${this.project().status}`);

  constructor() {
    effect(() => {
      if (typeof document !== 'undefined') {
        document.body.style.overflow = 'hidden';
      }
    });
  }

  ngOnDestroy(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  galleryText(id: string): GalleryText {
    return this.content().gallery[id];
  }

  openLightbox(index: number): void {
    this.lightboxIndex.set(index);
  }

  close(): void {
    this.projectsService.collapse();
  }

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }
}
