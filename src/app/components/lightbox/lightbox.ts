import {
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { GalleryText } from '../../i18n/dictionary.types';
import { GallerySlot, PROJECT_IMAGES_BASE } from '../../models/project.model';

@Component({
  selector: 'app-lightbox',
  templateUrl: './lightbox.html',
  styleUrl: './lightbox.scss',
  host: {
    '(document:keydown.escape)': 'onEscape()',
    '(document:keydown.arrowleft)': 'prev()',
    '(document:keydown.arrowright)': 'next()',
  },
})
export class LightboxComponent {
  private readonly i18n = inject(I18nService);

  readonly slots = input.required<GallerySlot[]>();
  readonly texts = input.required<Record<string, GalleryText>>();
  readonly slug = input.required<string>();
  readonly index = input.required<number>();
  readonly close = output<void>();

  readonly dict = this.i18n.dict;
  readonly current = linkedSignal(() => this.index());
  readonly broken = signal(false);

  readonly slot = computed(() => this.slots()[this.current()]);
  readonly text = computed(() => {
    const slot = this.slot();
    return slot ? this.texts()[slot.id] : undefined;
  });
  readonly src = computed(() => {
    const slot = this.slot();
    return slot ? `${PROJECT_IMAGES_BASE}/${this.slug()}/${slot.file}` : '';
  });
  readonly counter = computed(() => `${this.current() + 1} / ${this.slots().length}`);

  constructor() {
    effect(() => {
      this.current();
      this.broken.set(false);
    });
  }

  prev(): void {
    const length = this.slots().length;
    this.current.update((value) => (value - 1 + length) % length);
  }

  next(): void {
    const length = this.slots().length;
    this.current.update((value) => (value + 1) % length);
  }

  onEscape(): void {
    this.close.emit();
  }

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
