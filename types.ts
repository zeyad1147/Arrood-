
export enum DealQuality {
  WORTH_IT = 'WORTH_IT',
  AVERAGE = 'AVERAGE',
  WEAK = 'WEAK',
}

export interface Deal {
  id: string;
  title: string;
  merchantName: string;
  merchantVerified: boolean;
  originalPrice: number;
  discountedPrice: number;
  category: string;
  quality: DealQuality;
  qualityScore: number; // 0-100
  expiresAt: string;
  imageUrl: string;
  interestCount: number;
  description: string;
}

export interface MerchantStats {
  totalViews: number;
  totalClicks: number;
  totalInterest: number;
  dealsCount: number;
}

export type AppRole = 'user' | 'merchant' | 'admin';

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: AppRole;
  avatar?: string;
}

export interface Suggestion {
  field: string;
  currentValue: any;
  suggestedValue: any;
  reason: string;
}
