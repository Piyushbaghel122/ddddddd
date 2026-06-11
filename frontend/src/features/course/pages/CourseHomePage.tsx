import { Link } from "react-router-dom";

export default function CourseHomePage() {
  return (
    <main className="home-page">
      <span className="eyebrow">You are signed in</span>
      <h1>Welcome home.</h1>
      <p>Your course workspace and progress are ready.</p>
      <Link className="primary-button home-action" to="/payments">
        View purchases and billing
      </Link>
      <Link className="home-secondary-action" to="/leaderboard">
        Open leaderboard
      </Link>
    </main>
  );
}
