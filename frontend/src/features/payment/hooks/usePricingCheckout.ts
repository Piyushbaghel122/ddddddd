import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import { checkoutService } from "../services/checkoutService";
import type { CheckoutStatus, PricingPlan } from "../types/pricing";

export function usePricingCheckout() {
  const user = useSelector((state: RootState) => state.auth.user);
  const navigate = useNavigate();
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [plansLoading, setPlansLoading] = useState(true);
  const [activePlanId, setActivePlanId] = useState<string | null>(null);
  const [status, setStatus] = useState<CheckoutStatus>("idle");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    checkoutService
      .getPlans()
      .then((data) => {
        if (active) {
          setPlans(data);
        }
      })
      .catch(() => {
        if (active) {
          setMessage("Pricing is temporarily unavailable.");
        }
      })
      .finally(() => {
        if (active) {
          setPlansLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  async function selectPlan(plan: PricingPlan) {
    setMessage(null);

    if (plan.amount === 0) {
      navigate(user ? "/home" : "/register");
      return;
    }

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      setActivePlanId(plan.id);
      setStatus("creating");
      await checkoutService.openCheckout(plan, user);
      setStatus("success");
      setMessage(`${plan.name} payment completed successfully.`);
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Payment could not be completed."
      );
    } finally {
      setActivePlanId(null);
    }
  }

  return {
    plans,
    plansLoading,
    activePlanId,
    status,
    message,
    selectPlan,
  };
}
