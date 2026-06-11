export interface PricingPlan {
  id: string;
  name: string;
  amount: number;
  currency: string;
  interval: string;
  features: string[];
}

export type CheckoutStatus =
  | "idle"
  | "creating"
  | "processing"
  | "success"
  | "error";
