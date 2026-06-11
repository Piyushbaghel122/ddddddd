import axios from "axios";
import type { AuthUser } from "../../auth/store/authSlice";
import type { PricingPlan } from "../types/pricing";

const paymentApi = axios.create({
  baseURL:
    import.meta.env.VITE_PAYMENT_API_URL ??
    "http://localhost:3001/api/payments",
});

interface PlansResponse {
  success: boolean;
  plans: PricingPlan[];
}

interface CreateOrderResponse {
  key: string;
  payment: {
    _id: string;
  };
  razorpayOrder: {
    id: string;
    amount: number;
    currency: string;
  };
}

function loadRazorpayCheckout() {
  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  return new Promise<boolean>((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export const checkoutService = {
  async getPlans() {
    const response = await paymentApi.get<PlansResponse>("/plans");
    return response.data.plans;
  },

  async openCheckout(plan: PricingPlan, user: AuthUser) {
    const checkoutLoaded = await loadRazorpayCheckout();

    if (!checkoutLoaded) {
      throw new Error("Razorpay Checkout could not be loaded");
    }

    const orderResponse = await paymentApi.post<CreateOrderResponse>(
      "/create-order",
      {
        userId: user._id,
        planId: plan.id,
        customerName: user.username,
        customerEmail: user.email,
      }
    );

    const { key, razorpayOrder } = orderResponse.data;

    return new Promise<void>((resolve, reject) => {
      const checkout = new window.Razorpay({
        key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "Piyush Learning",
        description: plan.name,
        order_id: razorpayOrder.id,
        prefill: {
          name: user.username,
          email: user.email,
          contact: user.phone,
        },
        notes: {
          planId: plan.id,
          userId: user._id,
        },
        theme: {
          color: "#d9f27a",
        },
        modal: {
          ondismiss: () => reject(new Error("Payment cancelled")),
        },
        handler: async (payment) => {
          try {
            await paymentApi.post("/verify", payment);
            resolve();
          } catch {
            reject(new Error("Payment verification failed"));
          }
        },
      });

      checkout.on("payment.failed", (response) => {
        reject(new Error(response.error.description || "Payment failed"));
      });

      checkout.open();
    });
  },
};
