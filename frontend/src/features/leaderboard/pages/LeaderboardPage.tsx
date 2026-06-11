import { Link } from "react-router-dom";
import { LeaderboardPodium } from "../components/LeaderboardPodium";
import { LeaderboardTable } from "../components/LeaderboardTable";
import { useLeaderboard } from "../hooks/useLeaderboard";
import "../styles/leaderboard.scss";

export default function LeaderboardPage() {
  const { entries, loading, error } = useLeaderboard();

  return (
    <main className="leaderboard-page">
      <header className="leaderboard-hero">
        <div>
          <Link className="leaderboard-back" to="/home">
            Back to dashboard
          </Link>
          <span className="leaderboard-kicker">Community ranking</span>
          <h1>Leaderboard</h1>
          <p>
            Learn consistently, complete courses, and climb through the
            community ranks.
          </p>
        </div>
        <div className="leaderboard-stat">
          <strong>{entries.length}</strong>
          <span>active learners</span>
        </div>
      </header>

      {loading ? (
        <div className="leaderboard-state">Loading rankings...</div>
      ) : null}

      {error ? <div className="leaderboard-state error">{error}</div> : null}

      {!loading && !error && entries.length === 0 ? (
        <div className="leaderboard-state">
          No rankings yet. The first learner to earn points takes the lead.
        </div>
      ) : null}

      {!loading && !error && entries.length > 0 ? (
        <div className="leaderboard-content">
          <LeaderboardPodium entries={entries.slice(0, 3)} />
          <LeaderboardTable entries={entries.slice(3)} />
        </div>
      ) : null}
    </main>
  );
}
