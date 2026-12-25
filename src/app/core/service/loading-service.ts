import { computed, Injectable, signal } from '@angular/core';

const READ_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

@Injectable({ providedIn: 'root' })
export class LoadingService {
  readonly #fetchCount = signal(0);
  readonly #submitCount = signal(0);
  readonly #message = signal('Mohon tunggu sebentar, kami sedang memproses permintaan Anda.');

  /** True whenever any tracked GET/HEAD/OPTIONS request is in flight. */
  readonly isFetching = computed(() => this.#fetchCount() > 0);

  /** True whenever any tracked mutating request (POST/PUT/PATCH/DELETE) is in flight. */
  readonly isSubmitting = computed(() => this.#submitCount() > 0);

  /** True whenever any tracked HTTP request is in flight. */
  readonly isLoading = computed(() => this.#fetchCount() + this.#submitCount() > 0);

  /** Optional contextual message for the global loading overlay. */
  readonly message = this.#message.asReadonly();

  start(method: string, message?: string): void {
    if (READ_METHODS.has(method.toUpperCase())) {
      this.#fetchCount.update((count) => count + 1);
      return;
    }

    if (message) {
      this.#message.set(message);
    }
    this.#submitCount.update((count) => count + 1);
  }

  stop(method: string): void {
    if (READ_METHODS.has(method.toUpperCase())) {
      this.#fetchCount.update((count) => Math.max(0, count - 1));
      return;
    }

    this.#submitCount.update((count) => Math.max(0, count - 1));
    if (this.#submitCount() === 0) {
      this.#message.set('Mohon tunggu sebentar, kami sedang memproses permintaan Anda.');
    }
  }
}
