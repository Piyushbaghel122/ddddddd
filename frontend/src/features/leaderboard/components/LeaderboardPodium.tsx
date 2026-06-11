import { PlayerAvatar } from "./PlayerAvatar";
import type { LeaderboardEntry } from "../types/leaderboard";

interface LeaderboardPodiumProps {
  entries: LeaderboardEntry[];
}

const podiumOrder = [1, 0, 2];

export function LeaderboardPodium({ entries }: LeaderboardPodiumProps) {
  const topEntries = podiumOrder
    .map((index) => entries[index])
    .filter((entry): entry is LeaderboardEntry => Boolean(entry));

  return (
    <section className="leaderboard-podium" aria-label="Top players">
      {topEntries.map((entry) => (
        <article
          className={`podium-card podium-rank-${entry.rank}`}
          key={entry._id}
        >
          <span className="podium-medal">#{entry.rank}</span>
          <div className="podium-avatar">
            <PlayerAvatar avatar={entry.avatar} name={entry.name} />
          </div>
          <h2>{entry.name}</h2>
          <strong>{entry.points.toLocaleString()} XP</strong>
          <div className="podium-base" aria-hidden="true" />
        </article>
      ))}
    </section>
  );
}
