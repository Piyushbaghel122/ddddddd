import { useEffect, useState } from "react";
import { paymentService } from "../services/paymentService";
import type {
  BillingRecord,
  PurchasedCourse,
  Subscription,
} from "../types/payment";

export function usePaymentHistory() {
  const [courses, setCourses] = useState<PurchasedCourse[]>([]);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [billing, setBilling] = useState<BillingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadPaymentHistory() {
      try {
        const [purchasedCourses, currentSubscription, billingHistory] =
          await Promise.all([
            paymentService.getPurchasedCourses(),
            paymentService.getSubscription(),
            paymentService.getBillingHistory(),
          ]);

        if (!active) {
          return;
        }

        setCourses(purchasedCourses);
        setSubscription(currentSubscription);
        setBilling(billingHistory);
      } catch {
        if (active) {
          setError("We could not load your purchase history.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadPaymentHistory();

    return () => {
      active = false;
    };
  }, []);

  return { courses, subscription, billing, loading, error };
}
