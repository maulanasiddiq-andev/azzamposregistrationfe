// registration.service.ts
import { inject, Injectable, signal } from '@angular/core';
import { TenantSubscriptionRegistration } from '../model/subscription/tenant-subscription-registration';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpContext } from '@angular/common/http';
import { LOADING_MESSAGE } from '../interceptor/loading-interceptor';
import { Observable } from 'rxjs';
import { BaseResponse } from '../model/wrappers/base-response';
import { TenantSubscription } from '../model/subscription/tenant-subscription';

@Injectable({ providedIn: 'root' })
export class RegistrationService {
  #http = inject(HttpClient);
  apiUrl: string = environment.apiUrl + "TenantSubscription/";

  private readonly _profile = signal<TenantSubscriptionRegistration>(
    new TenantSubscriptionRegistration()
  );

  readonly profile = this._profile.asReadonly();
  readonly #completedRegistration = signal(false);

  // update top-level fields
  patch(changes: Partial<TenantSubscriptionRegistration>) {
    this._profile.update(p => ({ ...p, ...changes }));
  }

  // replace everything (e.g. after loading from an API)
  set(profile: TenantSubscriptionRegistration) {
    this._profile.set(profile);
  }

  // back to the default values
  reset() {
    this._profile.set(new TenantSubscriptionRegistration());
  }

  markCompleted() {
    this.#completedRegistration.set(true);
  }

  consumeCompleted(): boolean {
    const completed = this.#completedRegistration();
    this.#completedRegistration.set(false);
    return completed;
  }

  register(tenantSubscriptionRegistration: TenantSubscriptionRegistration): Observable<BaseResponse<TenantSubscription>> {
    const context = new HttpContext().set(
      LOADING_MESSAGE,
      'Mohon tunggu sebentar, kami sedang memproses akun tenant Anda.',
    );

    return this.#http.post<BaseResponse<TenantSubscription>>(
      this.apiUrl,
      tenantSubscriptionRegistration,
      { context },
    );
  }
}