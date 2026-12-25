import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { InputFormComponent } from '../../shared/input-form/input-form';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SelectFormComponent } from '../../shared/select-form/select-form';
import { ButtonComponent } from '../../shared/button/button';
import { RegistrationService } from '../../core/service/registration-service';
import { TenantSubscriptionRegistration } from '../../core/model/subscription/tenant-subscription-registration';
import { Router } from '@angular/router';
import { LocalStorageService } from '../../core/service/local-storage-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [InputFormComponent, ReactiveFormsModule, SelectFormComponent, ButtonComponent],
  selector: 'app-registration',
  styleUrl: './registration.scss',
  templateUrl: './registration.html',
})
export class Registration implements OnInit {
  private router = inject(Router);
  readonly #destroyRef = inject(DestroyRef);
  readonly registrationService = inject(RegistrationService);
  readonly #localStorageService = inject(LocalStorageService);
  readonly #fb = inject(NonNullableFormBuilder);
  readonly timezones = [
    { id: 1, name: 'Asia/Jakarta' },
    { id: 2, name: 'Asia/Pontianak' },
    { id: 3, name: 'Asia/Makassar' },
    { id: 4, name: 'Asia/Jayapura' },
  ];

  readonly #disableBackFromNav =
    (this.router.currentNavigation()?.extras.state as Record<string, unknown> | undefined)?.['disableBack'] === true;

  readonly #onPopState = () => {
    window.history.pushState({ disableBack: true }, '', window.location.href);
  };

  form!: ReturnType<typeof this.buildForm>;

  ngOnInit() {
    this.setupBackNavigationGuard();

    this.form = this.buildForm();

    this.form.valueChanges
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe((value) => {
        const jsonData = JSON.stringify(value);
        this.#localStorageService.setItem('registrationFormData', jsonData); 
      });
  }

  private setupBackNavigationGuard() {
    const completed = this.registrationService.consumeCompleted();
    const state = window.history.state as Record<string, unknown> | null | undefined;
    const shouldDisableBack =
      this.#disableBackFromNav || completed || state?.['disableBack'] === true;

    if (!shouldDisableBack) return;

    // Push a guard entry to keep the user on /registration and drop forward history.
    window.history.pushState({ disableBack: true }, '', window.location.href);
    window.addEventListener('popstate', this.#onPopState);
    this.#destroyRef.onDestroy(() => {
      window.removeEventListener('popstate', this.#onPopState);
    });
  }

  private buildForm() {
    const savedData = this.#localStorageService.getItem('registrationFormData');
    const parsedData = savedData ? JSON.parse(savedData) as TenantSubscriptionRegistration : null;

    const rawTimezone = parsedData?.timezone as string | number | undefined;
    const savedTimezone =
      typeof rawTimezone === 'number'
        ? (this.timezones.find((tz) => tz.id === rawTimezone)?.name ?? '')
        : (rawTimezone ?? '');

    return this.#fb.group({
      nama: [parsedData?.nama || '', Validators.required],
      subDomain: [parsedData?.subDomain || ''],
      fullDomain: [parsedData?.fullDomain || ''],
      alamat: [parsedData?.alamat || ''],
      telepon: [parsedData?.telepon || ''],
      noHP: [parsedData?.noHP || ''],
      noWA: [parsedData?.noWA || ''],
      noRekening: [parsedData?.noRekening || ''],
      userTelegram: [parsedData?.userTelegram || ''],
      kontakPerson: [parsedData?.kontakPerson || ''],
      headerLaporan: [parsedData?.headerLaporan || ''],
      logo: [parsedData?.logo || ''],
      NPWP: [parsedData?.npwp || ''],
      email: [
        parsedData?.email || '',
        [
          Validators.required,
          Validators.email,
          Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/),
        ],
      ],
      joinDate: [new Date()],
      timezone: [savedTimezone],
      timezoneName: [parsedData?.timezoneName || ''],
      subscriptionPlanId: [parsedData?.subscriptionPlanId || ''],
      masaAktif: [parsedData?.masaAktif || 0]
    })
  }

  get emailErrorMessage(): string {
    const emailControl = this.form.controls.email;
    if (emailControl.hasError('required')) {
      return 'Isi email bisnis terlebih dahulu';
    }
    if (emailControl.hasError('email') || emailControl.hasError('pattern')) {
      return 'Format email tidak valid';
    }
    return '';
  }

  onTimezoneSelected(timezone: { id: number; name: string; } | null) {
    if (!timezone) return;

    this.form.controls.timezoneName.setValue(timezone.name);
  }

  onSubmit() {
    if (this.form.valid) {
      const data = this.form.value as TenantSubscriptionRegistration;
      console.log(data)
      this.registrationService.set(data);
      this.router.navigate(['/select-subscription-plan']);
    }
  }
}
