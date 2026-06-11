import type { BillingRecord } from "../types/payment";

interface BillingHistoryProps {
  records: BillingRecord[];
}

export function BillingHistory({ records }: BillingHistoryProps) {
  return (
    <section className="payment-panel">
      <div className="section-heading">
        <div>
          <span className="payment-kicker">Receipts</span>
          <h2>Billing history</h2>
        </div>
        <span>{records.length} payments</span>
      </div>

      {records.length === 0 ? (
        <p className="empty-copy">
          Payment receipts will appear here after the payment service is
          connected.
        </p>
      ) : (
        <div className="billing-list">
          {records.map((record) => (
            <article className="billing-row" key={record.id}>
              <div>
                <strong>{record.description}</strong>
                <span>{new Date(record.createdAt).toLocaleDateString()}</span>
              </div>
              <strong>
                {record.currency} {record.amount}
              </strong>
              <span className={`status-pill ${record.status}`}>
                {record.status}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
