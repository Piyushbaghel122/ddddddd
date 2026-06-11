export interface LeaderboardEntry {
  _id: string;
  userId: string;
  name: string;
  avatar?: string;
  points: number;
  rank: number;
}

export interface LeaderboardResponse {
  total: number;
  leaderboard: LeaderboardEntry[];
}
