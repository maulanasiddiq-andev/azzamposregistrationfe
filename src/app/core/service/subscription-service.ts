import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { BaseResponse } from '../model/wrappers/base-response';
import { SearchResponse } from '../model/wrappers/search-response';
import { SubscriptionPlan } from '../model/subscription/subscription-plan';

@Service()
export class SubscriptionService {
  #http = inject(HttpClient);
  apiUrl: string = environment.apiUrl + "subscription/";

  getSubscriptionPlans(params: any): Observable<BaseResponse<SearchResponse<SubscriptionPlan>>> {
    return this.#http.get<BaseResponse<SearchResponse<SubscriptionPlan>>>(this.apiUrl + "search", { params: params });
  }
}
