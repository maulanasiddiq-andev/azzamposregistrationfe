import { BaseModel } from '../base-model';
import { SubscriptionFeature } from './subscription-feature';

export class SubscriptionPlan extends BaseModel {
  subscriptionPlanId: string;
  nama: string;
  harga: number;
  masaAktif: number;
  isTrial: boolean;
  features: SubscriptionFeature[] = [];
}