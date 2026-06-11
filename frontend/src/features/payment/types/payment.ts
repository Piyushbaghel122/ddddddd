export interface PurchasedCourse {
  id: string;
  title: string;
  category: string;
  image: string;
  price: number;
  enrolledAt: string;
}

export interface Subscription {
  planName: string;
  status: "active" | "pending" | "cancelled" | "expired";
  amount: number;
  currency: string;
  nextBillingDate?: string;
  autoRenew: boolean;
}

export interface BillingRecord {
  id: string;
  description: string;
  amount: number;
  currency: string;
  status: "success" | "pending" | "failed" | "refunded";
  createdAt: string;
}
