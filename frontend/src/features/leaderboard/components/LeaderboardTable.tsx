import { PlayerAvatar } from "./PlayerAvatar";
import type { LeaderboardEntry } from "../types/leaderboard";

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
}

export function LeaderboardTable({ entries }: LeaderboardTableProps) {
  return (
    <section className="leaderboard-list">
      <header>
        <span>Rank</span>
        <span>Student</span>
        <span>Points</span>
      </header>

      {entries.map((entry) => (
        <article className="leaderboard-row" key={entry._id}>
          <strong className="row-rank">#{entry.rank}</strong>
          <div className="row-player">
            <div className="row-avatar">
              <PlayerAvatar avatar={entry.avatar} name={entry.name} />
            </div>
            <div>
              <strong>{entry.name}</strong>
              <span>Learning streak active</span>
            </div>
          </div>
          <strong className="row-points">
            {entry.points.toLocaleString()} XP
          </strong>
        </article>
      ))}
    </section>
  );
}
