import { Routes } from '@angular/router';
import { Registration } from './modules/registration/registration';
import { SelectSubscriptionPlan } from './modules/select-subscription-plan/select-subscription-plan';
import { Confirmation } from './modules/confirmation/confirmation';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'registration',
    pathMatch: 'full'
  },
  {
    path: 'registration',
    component: Registration
  },
  {
    path: 'select-subscription-plan',
    component: SelectSubscriptionPlan
  },
  {
    path: 'confirmation',
    component: Confirmation
  }
];
