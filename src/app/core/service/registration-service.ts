// registration.service.ts
import { inject, Injectable, signal } from '@angular/core';
import { TenantSubscriptionRegistration } from '../model/subscription/tenant-subscription-registration';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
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

  register(tenantSubscriptionRegistration: TenantSubscriptionRegistration): Observable<BaseResponse<TenantSubscription>> {
    return this.#http.post<BaseResponse<TenantSubscription>>(this.apiUrl, tenantSubscriptionRegistration)
  }
}