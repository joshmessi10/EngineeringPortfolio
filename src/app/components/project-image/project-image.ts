import { Component, computed, inject, input, output, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { GallerySlot, PROJECT_IMAGES_BASE } from '../../models/project.model';
import { GalleryText } from '../../i18n/dictionary.types';

@Component({
  selector: 'app-project-image',
  templateUrl: './project-image.html',
  styleUrl: './project-image.scss',
})
export class ProjectImageComponent {
  private readonly i18n = inject(I18nService);

  readonly slot = input.required<GallerySlot>();
  readonly slug = input.required<string>();
  readonly text = input.required<GalleryText>();
  readonly open = output<void>();

  readonly dict = this.i18n.dict;
  readonly loaded = signal(false);
  readonly broken = signal(false);

  readonly src = computed(() => `${PROJECT_IMAGES_BASE}/${this.slug()}/${this.slot().file}`);
  readonly expected = computed(() => `public/${this.src()}`);
  readonly ratio = computed(() => this.slot().aspect.replace(':', ' / '));
}
