import { usePricingCheckout } from "../hooks/usePricingCheckout";
import "../styles/pricing.scss";

export function PricingSection() {
  const {
    plans,
    plansLoading,
    activePlanId,
    status,
    message,
    selectPlan,
  } = usePricingCheckout();

  return (
    <section className="pricing-section" id="pricing">
      <header className="pricing-heading">
        <span>Simple pricing</span>
        <h2>Choose how far you want to go.</h2>
        <p>
          Start free, then unlock certificates, live sessions, and the full
          learning library when you are ready.
        </p>
      </header>

      {plansLoading ? (
        <div className="pricing-state">Loading live pricing...</div>
      ) : (
        <div className="pricing-grid">
          {plans.map((plan) => {
            const processing = activePlanId === plan.id;

            return (
              <article
                className={`pricing-card ${
                  plan.id === "pro" ? "featured" : ""
                }`}
                key={plan.id}
              >
                {plan.id === "pro" ? (
                  <span className="popular-pill">Most popular</span>
                ) : null}
                <h3>{plan.name}</h3>
                <div className="plan-price">
                  <strong>
                    {plan.amount === 0
                      ? "Free"
                      : `₹${plan.amount.toLocaleString("en-IN")}`}
                  </strong>
                  {plan.amount > 0 ? <span>/{plan.interval}</span> : null}
                </div>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span aria-hidden="true">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  disabled={processing}
                  onClick={() => void selectPlan(plan)}
                  type="button"
                >
                  {processing ? "Opening checkout..." : "Get started"}
                </button>
              </article>
            );
          })}
        </div>
      )}

      {message ? (
        <div
          className={`checkout-message ${
            status === "success" ? "success" : "error"
          }`}
          role="status"
        >
          {message}
        </div>
      ) : null}
    </section>
  );
}
