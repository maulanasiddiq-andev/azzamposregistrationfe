export class TenantSubscriptionRegistration {
  nama: string;
  subDomain: string;
  fullDomain: string;
  alamat?: string;
  telepon: string;
  noHP: string;
  noWA?: string;
  noRekening?: string;
  userTelegram?: string;
  kontakPerson?: string;
  headerLaporan?: string;
  // Image Base64 string
  logo?: string;
  npwp?: string;
  email?: string;
  joinDate: Date;
  timezone?: string;
  timezoneName?: string;
  // Subscription
  subscriptionPlanId: string;
  masaAktif: number = 0;
}