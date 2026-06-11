import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import type { RootState } from "../../app/store";
import "./profile.scss";

export default function ProfilePage() {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <main className="profile-page">
      <header>
        <Link to="/">LUMORA</Link>
        <Link to="/">Back to Home</Link>
      </header>
      <section className="profile-card">
        <span className="profile-page-avatar">:)</span>
        <p>YOUR PROFILE</p>
        <h1>{user?.username || "Piyush BHAIYA"}</h1>
        <div>
          <label>
            Email
            <strong>{user?.email || "piyush@example.com"}</strong>
          </label>
          <label>
            Phone
            <strong>{user?.phone || "+91 99934 78545"}</strong>
          </label>
          <label>
            Country
            <strong>{user?.country || "India"}</strong>
          </label>
        </div>
        <Link to="/courses">Explore Courses</Link>
      </section>
    </main>
  );
}
