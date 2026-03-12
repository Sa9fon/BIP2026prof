export type UserRole = 'staff' | 'partner' | 'student';

export interface EcoImpact {
  cupsSaved: number;
  plasticReducedKg: number;
  co2ReducedKg: number;
}

export interface Promo {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  status: 'active' | 'paused';
  views: number;
  redeemed: number;
  discountValue: string;
  startDate: string;
  endDate: string;
}

export interface Activity {
  id: string;
  type: 'scan' | 'redeem';
  points?: number;
  reward?: string;
  userName: string;
  timestamp: string;
  location: string;
}
