import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import "./callback.scss";

export default function CallbackPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="callback-page">
      <header className="callback-header">
        <Link to="/" aria-label="Back to home">
          <span className="callback-logo">S</span>
          <strong>Sheryians Coding School</strong>
        </Link>
        <Link className="callback-back" to="/">
          Back to Home
        </Link>
      </header>

      <section className="callback-page-content">
        <form className="callback-page-form" onSubmit={handleSubmit}>
          <h1>Request a Callback</h1>
          <p>Fill the form below to request a callback from our team.</p>

          <label>
            Name
            <input name="name" placeholder="Enter your Name here" required />
          </label>

          <label>
            Phone no.
            <span className="callback-phone-input">
              <b>IN &nbsp; +91</b>
              <input
                inputMode="numeric"
                name="phone"
                placeholder="Enter your number here"
                required
              />
            </span>
          </label>

          <label>
            Enquiry For
            <select name="enquiry" defaultValue="website">
              <option value="website">Online Course (Website)</option>
              <option value="bootcamp">Bootcamp</option>
              <option value="offline">Offline Course</option>
            </select>
          </label>

          <label>
            How can we help you?
            <textarea
              name="message"
              placeholder="E.g. I want details about the offline course, fees, and schedule..."
              rows={3}
            />
          </label>

          <button type="submit">Send &nbsp; Book My Callback</button>

          {submitted ? (
            <div className="callback-success" role="status">
              Thanks! Our team will contact you shortly.
            </div>
          ) : null}
        </form>
      </section>
    </main>
  );
}
