import mongoose, { type Document } from "mongoose";

export interface ILeaderboard extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  avatar?: string;
  points: number;
}

const leaderboardSchema = new mongoose.Schema<ILeaderboard>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    avatar: {
      type: String,
      default: "",
    },
    points: {
      type: Number,
      default: 0,
      min: 0,
      index: true,
    },
  },
  { timestamps: true }
);

const LeaderboardModel = mongoose.model<ILeaderboard>(
  "Leaderboard",
  leaderboardSchema
);

export default LeaderboardModel;
