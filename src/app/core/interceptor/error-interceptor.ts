import { HttpContextToken, HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, tap, throwError } from 'rxjs';
import { ToastService } from '../service/toast-service';

/** Set to true on an HttpRequest context to suppress the global error toast. */
export const SKIP_ERROR_TOAST = new HttpContextToken<boolean>(() => false);

function extractMessagesFromBody(body: unknown): string | null {
  if (!body) return null;

  if (typeof body === 'string') {
    const trimmed = body.trim();
    if (!trimmed || trimmed.startsWith('<')) return null;
    return trimmed;
  }

  if (typeof body !== 'object') return null;

  const record = body as Record<string, unknown>;

  if (Array.isArray(record['messages'])) {
    const messages = record['messages']
      .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
      .map((item) => item.trim());
    if (messages.length > 0) {
      return messages.join(', ');
    }
  }

  for (const key of ['message', 'detail', 'title', 'error']) {
    const value = record[key];
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }

  return null;
}

function getHttpErrorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return 'Tidak dapat terhubung ke server. Periksa koneksi Anda atau pastikan server aktif.';
  }

  const bodyMessage = extractMessagesFromBody(error.error);
  if (bodyMessage) {
    return bodyMessage;
  }

  switch (error.status) {
    case 400:
      return 'Permintaan tidak valid. Periksa kembali data Anda.';
    case 401:
      return 'Sesi tidak valid atau tidak diizinkan.';
    case 403:
      return 'Anda tidak memiliki akses untuk melakukan tindakan ini.';
    case 404:
      return 'Data atau layanan tidak ditemukan.';
    case 408:
      return 'Waktu permintaan habis. Silakan coba lagi.';
    case 422:
      return 'Data yang dikirim tidak valid.';
    default:
      if (error.status >= 500) {
        return 'Terjadi kesalahan pada server. Silakan coba lagi nanti.';
      }
      return error.message || 'Terjadi kesalahan saat memproses permintaan.';
  }
}

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.context.get(SKIP_ERROR_TOAST)) {
    return next(req);
  }

  const toastService = inject(ToastService);

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse && event.body && typeof event.body === 'object') {
        const body = event.body as Record<string, unknown>;
        if (body['succeeded'] === false) {
          const message = extractMessagesFromBody(body) ?? 'Permintaan gagal diproses.';
          toastService.error(message);
        }
      }
    }),
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        toastService.error(getHttpErrorMessage(error));
      } else {
        toastService.error('Terjadi kesalahan tak terduga. Silakan coba lagi.');
      }

      return throwError(() => error);
    }),
  );
};
