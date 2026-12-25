import { HttpContextToken, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoadingService } from '../service/loading-service';

/** Set to true on an HttpRequest context to bypass the global loading indicator. */
export const SKIP_LOADING = new HttpContextToken<boolean>(() => false);

/** Optional custom message displayed in the global overlay for mutating requests. */
export const LOADING_MESSAGE = new HttpContextToken<string | undefined>(() => undefined);

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.context.get(SKIP_LOADING)) {
    return next(req);
  }

  const loadingService = inject(LoadingService);
  const message = req.context.get(LOADING_MESSAGE);

  loadingService.start(req.method, message);

  return next(req).pipe(finalize(() => loadingService.stop(req.method)));
};
