import { useEffect, useState } from "react";
import { leaderboardService } from "../services/leaderboardService";
import type { LeaderboardEntry } from "../types/leaderboard";

export function useLeaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadLeaderboard() {
      try {
        const data = await leaderboardService.getLeaderboard();

        if (active) {
          setEntries(data.leaderboard);
        }
      } catch {
        if (active) {
          setError("The leaderboard could not be loaded.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadLeaderboard();

    return () => {
      active = false;
    };
  }, []);

  return { entries, loading, error };
}
