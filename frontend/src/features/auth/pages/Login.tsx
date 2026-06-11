import { type FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../hooks/useAuth";
import type { RootState } from "../../../app/store";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const user = useSelector((state: RootState) => state.auth.user);
  const userLoading = useSelector(
    (state: RootState) => state.auth.userLoading
  );
  const errors = useSelector((state: RootState) => state.auth.error);
  const { handleLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const loggedIn = await handleLogin({ email, password });

    if (loggedIn) {
      navigate("/home");
    }
  };

  if (user) {
    return <Navigate to="/home" replace />;
  }

  return (
    <main className="auth-page">
      <aside className="auth-aside login-aside">
        <Link className="brand" to="/">
          <span className="brand-mark">P</span>
          Piyush
        </Link>
        <div className="aside-copy">
          <span className="eyebrow">Good to see you</span>
          <h1>Pick up right where you left off.</h1>
          <p>
            Your workspace, progress, and ideas are waiting for you in one
            calm place.
          </p>
        </div>
        <div className="aside-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </aside>

      <section className="auth-panel">
        <div className="auth-card compact-card">
          <div className="auth-heading">
            <span className="eyebrow">Sign in</span>
            <h2>Welcome back</h2>
            <p>Use your email and password to continue.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Email address
              <input
                autoComplete="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@gmail.com"
                required
                type="email"
                value={email}
              />
            </label>

            <label>
              Password
              <input
                autoComplete="current-password"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Your password"
                required
                type="password"
                value={password}
              />
            </label>

            <div className="form-meta">
              <label className="checkbox-label">
                <input type="checkbox" />
                Remember me
              </label>
              <a href="mailto:support@example.com">Need help?</a>
            </div>

            {errors.length > 0 && (
              <div className="form-error" role="alert">
                {errors.join(", ")}
              </div>
            )}

            <button className="primary-button" disabled={userLoading}>
              {userLoading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="auth-switch">
            New here? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
