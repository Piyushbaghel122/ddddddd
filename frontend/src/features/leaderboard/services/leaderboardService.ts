import { apiClient } from "../../../shared/services/apiClient";
import type { LeaderboardResponse } from "../types/leaderboard";

export const leaderboardService = {
  async getLeaderboard() {
    const response = await apiClient.get<LeaderboardResponse>(
      "/courses/leaderboard"
    );
    return response.data;
  },
};
