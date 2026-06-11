import type { Subscription } from "../types/payment";

interface SubscriptionCardProps {
  subscription: Subscription | null;
}

export function SubscriptionCard({ subscription }: SubscriptionCardProps) {
  return (
    <section className="payment-panel subscription-card">
      <div>
        <span className="payment-kicker">Subscription</span>
        <h2>{subscription?.planName ?? "No active plan"}</h2>
        <p>
          {subscription
            ? `${subscription.currency} ${subscription.amount} per billing cycle`
            : "Buy courses individually or choose a plan when subscriptions are available."}
        </p>
      </div>
      <span className={`status-pill ${subscription?.status ?? "inactive"}`}>
        {subscription?.status ?? "Inactive"}
      </span>
    </section>
  );
}
