import { Injectable, signal } from '@angular/core';

export type ToastType = 'error' | 'success' | 'info' | 'warning';

export interface ToastItem {
  id: number;
  type: ToastType;
  title?: string;
  message: string;
  duration: number;
}

export interface ToastOptions {
  type?: ToastType;
  title?: string;
  duration?: number;
}

export const DEFAULT_TOAST_DURATION = 5000;

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly #toasts = signal<ToastItem[]>([]);
  readonly #timers = new Map<number, ReturnType<typeof setTimeout>>();
  #nextId = 1;

  readonly toasts = this.#toasts.asReadonly();

  show(message: string, options: ToastOptions = {}): number {
    const id = this.#nextId++;
    const duration = options.duration ?? DEFAULT_TOAST_DURATION;
    const toast: ToastItem = {
      id,
      type: options.type ?? 'info',
      title: options.title,
      message,
      duration,
    };

    this.#toasts.update((items) => [...items, toast]);

    if (duration > 0) {
      const timer = setTimeout(() => this.dismiss(id), duration);
      this.#timers.set(id, timer);
    }

    return id;
  }

  error(message: string, title = 'Terjadi Kesalahan', duration = DEFAULT_TOAST_DURATION): number {
    return this.show(message, { type: 'error', title, duration });
  }

  success(message: string, title = 'Berhasil', duration = DEFAULT_TOAST_DURATION): number {
    return this.show(message, { type: 'success', title, duration });
  }

  warning(message: string, title = 'Perhatian', duration = DEFAULT_TOAST_DURATION): number {
    return this.show(message, { type: 'warning', title, duration });
  }

  info(message: string, title = 'Informasi', duration = DEFAULT_TOAST_DURATION): number {
    return this.show(message, { type: 'info', title, duration });
  }

  dismiss(id: number): void {
    const timer = this.#timers.get(id);
    if (timer !== undefined) {
      clearTimeout(timer);
      this.#timers.delete(id);
    }

    this.#toasts.update((items) => items.filter((item) => item.id !== id));
  }

  clear(): void {
    for (const timer of this.#timers.values()) {
      clearTimeout(timer);
    }
    this.#timers.clear();
    this.#toasts.set([]);
  }
}
