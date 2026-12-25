import { AfterViewInit, Component, inject, OnInit, signal } from '@angular/core';
import { SubscriptionService } from '../../core/service/subscription-service';
import { SubscriptionPlan } from '../../core/model/subscription/subscription-plan';
import { SearchResponse } from '../../core/model/wrappers/search-response';
import { SearchParams } from '../../core/model/filters/search-params';
import { RegistrationService } from '../../core/service/registration-service';
import { ButtonComponent } from '../../shared/button/button';
import { LocalStorageService } from '../../core/service/local-storage-service';
import { TenantSubscriptionRegistration } from '../../core/model/subscription/tenant-subscription-registration';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { LoadingService } from '../../core/service/loading-service';

@Component({
  imports: [ButtonComponent],
  selector: 'app-select-subscription-plan',
  styleUrl: './select-subscription-plan.scss',
  templateUrl: './select-subscription-plan.html',
})
export class SelectSubscriptionPlan implements OnInit, AfterViewInit {
  readonly #location = inject(Location);
  readonly #router = inject(Router);
  readonly #localStorageService = inject(LocalStorageService);
  readonly #registrationService = inject(RegistrationService);
  readonly #subscriptionPlanService = inject(SubscriptionService);
  protected readonly loadingService = inject(LoadingService);

  registrationData = signal<TenantSubscriptionRegistration>(new TenantSubscriptionRegistration());
  subscriptionPlan = signal<SearchResponse<SubscriptionPlan>>(new SearchResponse<SubscriptionPlan>());
  subscriptionPlanSearchParams = new SearchParams();

  selectedSubscriptionPlan = signal<SubscriptionPlan>(new SubscriptionPlan());
  readonly skeletonCards = [1, 2, 3];

  ngOnInit() {
    const savedData = this.#localStorageService.getItem('registrationFormData');
    const parsedData = savedData ? JSON.parse(savedData) as TenantSubscriptionRegistration : null;

    this.registrationData.set(parsedData || new TenantSubscriptionRegistration());

    if (
      parsedData?.nama == null || parsedData?.nama == '' ||
      // parsedData?.fullDomain == null || parsedData?.fullDomain == '' || 
      // parsedData?.subDomain == null || parsedData?.subDomain == '' ||
      // parsedData?.telepon == null || parsedData?.telepon == '' ||
      parsedData?.noHP == null || parsedData?.noHP == '' ||
      parsedData?.alamat == null || parsedData?.alamat == ''
    ) {
      this.#location.back();
    }
  }

  ngAfterViewInit(): void {
    this.getSubscriptionPlans()
  }

  getSubscriptionPlans() {
    this.#subscriptionPlanService.getSubscriptionPlans(this.subscriptionPlanSearchParams)
      .subscribe((result) => {
        if (result.succeeded) {
          this.subscriptionPlan.set(result.data);

          if (this.registrationData().subscriptionPlanId) {
            const selectedPlan = result.data.items?.find((plan) => plan.subscriptionPlanId === this.registrationData().subscriptionPlanId);
            if (selectedPlan) {
              this.selectedSubscriptionPlan.set(selectedPlan);
            }
          }
        }
      });
  }

  onSelectSubscriptionPlan(subscriptionPlan: SubscriptionPlan) {
    this.registrationData.update((data) => {
      data.subscriptionPlanId = subscriptionPlan.subscriptionPlanId;
      data.masaAktif = subscriptionPlan.masaAktif;
      return data;
    });

    const storedData = JSON.stringify(this.registrationData())
    this.#localStorageService.setItem('registrationFormData', storedData);

    this.selectedSubscriptionPlan.set(subscriptionPlan);
  }

  register() {
    if (this.loadingService.isSubmitting() || !this.selectedSubscriptionPlan()?.subscriptionPlanId) return;

    const email = this.registrationData().email;

    this.#registrationService.register(this.registrationData())
      .subscribe((result) => {
        if (result.succeeded) {
          this.#localStorageService.removeItem('registrationFormData');
          this.#registrationService.reset();
          this.#registrationService.markCompleted();
          this.#router.navigate(['/confirmation'], {
            replaceUrl: true,
            state: { email },
          });
        }
      });
  }

  goBack() {
    this.#location.back();
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(price ?? 0);
  }
}
