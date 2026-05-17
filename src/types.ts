
export interface User {
  id: string;
  email: string;
  name?: string;
  is_member: boolean;
  membership_type: 'monthly' | 'yearly' | null;
  membership_expires_at: string | null;
  daily_usage: number;
  last_usage_date: string;
}

export interface Generation {
  id: string;
  user_id: string | null;
  prompt: string;
  result: string;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  payment_method: 'stripe' | 'alipay';
  membership_type: 'monthly' | 'yearly';
  created_at: string;
}

export interface PricingPlan {
  type: 'free' | 'monthly' | 'yearly';
  name: string;
  price: number;
  pricePeriod: string;
  features: string[];
  isPopular?: boolean;
}

