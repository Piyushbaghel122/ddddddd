import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import { BillingHistory } from "../components/BillingHistory";
import { PurchaseHistory } from "../components/PurchaseHistory";
import { SubscriptionCard } from "../components/SubscriptionCard";
import { usePaymentHistory } from "../hooks/usePaymentHistory";
import "../styles/payment.css";

export default function PaymentHistoryPage() {
  const user = useSelector((state: RootState) => state.auth.user);
  const { courses, subscription, billing, loading, error } =
    usePaymentHistory();

  return (
    <main className="payment-page">
      <header className="payment-header">
        <div>
          <Link className="back-link" to="/home">
            Back to courses
          </Link>
          <span className="payment-kicker">Account activity</span>
          <h1>Purchases and billing</h1>
          <p>
            See every course you bought, your subscription, and payment
            receipts in one place.
          </p>
        </div>

        <div className="payment-user-card">
          <span>{user?.username.slice(0, 1).toUpperCase() ?? "U"}</span>
          <div>
            <strong>{user?.username ?? "User"}</strong>
            <small>{courses.length} courses in your library</small>
          </div>
        </div>
      </header>

      {loading ? <p className="payment-message">Loading history...</p> : null}
      {error ? <p className="payment-message error">{error}</p> : null}

      {!loading ? (
        <div className="payment-content">
          <SubscriptionCard subscription={subscription} />
          <PurchaseHistory courses={courses} />
          <BillingHistory records={billing} />
        </div>
      ) : null}
    </main>
  );
}
