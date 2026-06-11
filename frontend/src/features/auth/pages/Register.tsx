import { type ChangeEvent, type FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../hooks/useAuth";
import type { RootState } from "../../../app/store";

const initialForm = {
  username: "",
  email: "",
  password: "",
  phone: "",
  country: "",
};

export default function Register() {
  const [formData, setFormData] = useState(initialForm);
  const user = useSelector((state: RootState) => state.auth.user);
  const userLoading = useSelector(
    (state: RootState) => state.auth.userLoading
  );
  const errors = useSelector((state: RootState) => state.auth.error);
  const { handleRegister } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const registered = await handleRegister(formData);

    if (registered) {
      navigate("/home");
    }
  };

  if (user) {
    return <Navigate to="/home" replace />;
  }

  return (
    <main className="auth-page">
      <aside className="auth-aside">
        <Link className="brand" to="/">
          <span className="brand-mark">P</span>
          Piyush
        </Link>
        <div className="aside-copy">
          <span className="eyebrow">Start something good</span>
          <h1>Build your next chapter with us.</h1>
          <p>
            Create one account for learning, collaboration, and everything
            you are ready to make.
          </p>
        </div>
        <div className="aside-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </aside>

      <section className="auth-panel">
        <div className="auth-card">
          <div className="auth-heading">
            <span className="eyebrow">Create account</span>
            <h2>Welcome aboard</h2>
            <p>Enter your details and we will get you set up.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Username
              <input
                autoComplete="username"
                name="username"
                onChange={handleChange}
                placeholder="Your name"
                required
                value={formData.username}
              />
            </label>

            <label>
              Email address
              <input
                autoComplete="email"
                name="email"
                onChange={handleChange}
                placeholder="you@gmail.com"
                required
                type="email"
                value={formData.email}
              />
            </label>

            <label>
              Password
              <input
                autoComplete="new-password"
                minLength={6}
                name="password"
                onChange={handleChange}
                placeholder="At least 6 characters"
                required
                type="password"
                value={formData.password}
              />
            </label>

            <div className="form-row">
              <label>
                Phone
                <input
                  autoComplete="tel"
                  name="phone"
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  required
                  type="tel"
                  value={formData.phone}
                />
              </label>

              <label>
                Country
                <input
                  autoComplete="country-name"
                  name="country"
                  onChange={handleChange}
                  placeholder="India"
                  value={formData.country}
                />
              </label>
            </div>

            {errors.length > 0 && (
              <div className="form-error" role="alert">
                {errors.join(", ")}
              </div>
            )}

            <button className="primary-button" disabled={userLoading}>
              {userLoading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
